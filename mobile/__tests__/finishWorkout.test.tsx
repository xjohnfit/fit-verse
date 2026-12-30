import { Alert } from 'react-native';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, screen, userEvent, waitFor } from '@testing-library/react-native';
import Toast from 'react-native-toast-message';
import StartWorkoutScreen from '@/app/workout/startWorkoutScreen';
import { mockApi } from '@/test-utils/mockApi';
import { renderWithStore, signedIn } from '@/test-utils/renderWithStore';

jest.mock('expo-router', () => ({
    router: { replace: jest.fn(), back: jest.fn() },
    useLocalSearchParams: () => ({}),
}));
jest.mock('expo-notifications', () => ({
    getPermissionsAsync: async () => ({ status: 'granted' }),
    setNotificationCategoryAsync: jest.fn(),
    cancelAllScheduledNotificationsAsync: jest.fn(async () => {}),
}));

// A workout in progress, with one set completed
const savedExercise = {
    id: 'exercise-1',
    name: 'Bench Press',
    description: '',
    instructions: [],
    image: '',
    category: 'Chest',
    sets: [{ id: 'exercise-1-set-1', setNumber: 1, completed: true, weight: 100, reps: 8 }],
};

// What the screen loads when it opens
const screenData = {
    'GET /exercises': { body: [] },
    'GET /exercises/by-category': { body: {} },
    'GET /workouts': { body: [] },
};

const serverError = { status: 500, body: { message: 'Server error' } };

// The exercises stored on the phone
const savedExercises = async () => JSON.parse((await AsyncStorage.getItem('workout_exercises'))!);

// Taps Finish, then Finish again in the confirmation alert
const finishWorkout = async () => {
    await userEvent.setup().press(screen.getByText('Finish'));
    const buttons = jest.mocked(Alert.alert).mock.lastCall![2]!;
    await act(async () => buttons.find((button) => button.text === 'Finish')!.onPress!());
};

beforeEach(async () => {
    // Alerts, toasts and expected error logs
    jest.clearAllMocks();
    jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    jest.spyOn(Toast, 'show').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});

    // The workout on the phone
    await AsyncStorage.setItem('workout_start_time', Date.now().toString());
    await AsyncStorage.setItem('workout_exercises', JSON.stringify([savedExercise]));
});

describe('finishing a workout', () => {
    it.each([
        ['the server answers 500', serverError],
        ['the request never reaches the server', 'offline' as const],
    ])('keeps the workout when %s', async (_name, reply) => {
        mockApi({ ...screenData, 'POST /workouts': reply });
        await renderWithStore(<StartWorkoutScreen />, signedIn);
        await screen.findByText('Bench Press');

        await finishWorkout();

        // Still on the screen
        await waitFor(() =>
            expect(Toast.show).toHaveBeenCalledWith(expect.objectContaining({ type: 'error' })),
        );
        expect(screen.getByText('Bench Press')).toBeOnTheScreen();
        expect(router.replace).not.toHaveBeenCalled();

        // Still on the phone
        expect(await savedExercises()).toMatchObject([savedExercise]);
        expect(await AsyncStorage.getItem('workout_start_time')).not.toBeNull();

        // The timer still runs, so its button offers Pause
        expect(screen.getByText('Pause')).toBeOnTheScreen();
    });

    it('saves on the second try, and only then clears the workout', async () => {
        const routes: Parameters<typeof mockApi>[0] = {
            ...screenData,
            'POST /workouts': serverError,
        };
        const calls = mockApi(routes);
        await renderWithStore(<StartWorkoutScreen />, signedIn);
        await screen.findByText('Bench Press');

        // First try fails
        await finishWorkout();
        await waitFor(() => expect(Toast.show).toHaveBeenCalled());
        expect(await savedExercises()).toHaveLength(1);

        // Second try works
        routes['POST /workouts'] = { status: 201, body: {} };
        await finishWorkout();
        await waitFor(() =>
            expect(router.replace).toHaveBeenCalledWith(
                expect.objectContaining({ pathname: '/workout/workoutSummary' }),
            ),
        );
        expect(await AsyncStorage.getItem('workout_exercises')).toBeNull();
        expect(await AsyncStorage.getItem('workout_start_time')).toBeNull();
        expect(calls.filter((call) => call.route === 'POST /workouts')).toHaveLength(2);
    });
});

describe('reopening a workout started from a template', () => {
    it('keeps the completed sets instead of loading the template again', async () => {
        await AsyncStorage.setItem('workout_template_id', 'template-1');
        mockApi({
            ...screenData,
            'GET /workout-templates/template-1': {
                body: {
                    data: {
                        _id: 'template-1',
                        name: 'Push Day',
                        exercises: [
                            {
                                exerciseId: 'exercise-1',
                                exerciseName: 'Bench Press',
                                sets: [{ setNumber: 1, targetReps: 10 }],
                            },
                        ],
                    },
                },
            },
        });
        await renderWithStore(<StartWorkoutScreen />, signedIn);

        // The template's name shows once it has loaded
        await screen.findByText('Push Day');
        expect((await savedExercises())[0].sets[0]).toMatchObject({ completed: true, reps: 8 });
    });
});
