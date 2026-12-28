import AsyncStorage from '@react-native-async-storage/async-storage';
import { screen, userEvent, waitFor } from '@testing-library/react-native';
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
}));

// A workout in progress, saved on the phone with one set
const savedExercise = {
    id: 'exercise-1',
    name: 'Bench Press',
    description: '',
    instructions: [],
    image: '',
    category: 'Chest',
    sets: [{ id: 'exercise-1-set-1', setNumber: 1, completed: false, weight: 100, reps: 8 }],
};

describe('adding a set to a workout', () => {
    it('shows a second set and saves it on the phone', async () => {
                mockApi({
            'GET /exercises': { body: [] },
            'GET /exercises/by-category': { body: {} },
            'GET /workouts': { body: [] },
        });
        await AsyncStorage.setItem('workout_exercises', JSON.stringify([savedExercise]));
        await renderWithStore(<StartWorkoutScreen />, signedIn);

        // Each set has one "reps" label, so counting them counts the sets
        expect(await screen.findByText('Bench Press')).toBeOnTheScreen();
        expect(screen.getAllByText('reps')).toHaveLength(1);

        await userEvent.setup().press(screen.getByText('Add Set'));

        expect(screen.getAllByText('reps')).toHaveLength(2);
        await waitFor(async () => {
            const saved = JSON.parse((await AsyncStorage.getItem('workout_exercises'))!);
            expect(saved[0].sets).toHaveLength(2);
        });
    });
});
