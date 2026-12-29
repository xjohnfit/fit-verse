import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, render, screen, waitFor } from '@testing-library/react-native';
import RootLayout from '@/app/_layout';
import { registerForPushNotificationsAsync } from '@/lib/notifications';
import { clearCredentials } from '@/slices/authSlice';
import store from '@/store';
import { mockApi } from '@/test-utils/mockApi';
import { testUser } from '@/test-utils/renderWithStore';

// The app's screens: one line of text stands in for them
jest.mock('expo-router', () => {
    const { Text } = require('react-native');
    return { Stack: () => <Text>App screens</Text> };
});

// Phone features the test can't use
jest.mock('expo-splash-screen', () => ({
    preventAutoHideAsync: jest.fn(async () => true),
    hideAsync: jest.fn(async () => {}),
}));
jest.mock('expo-notifications', () => ({ setNotificationHandler: jest.fn() }));
jest.mock('@/lib/notifications', () => ({
    registerForPushNotificationsAsync: jest.fn(async () => 'push-token'),
}));
jest.mock('@/hooks/useSocket', () => ({ useSocket: jest.fn() }));

beforeEach(() => {
    jest.clearAllMocks();
});

// The layout uses the app's own store, so sign out after each test
afterEach(async () => {
    await act(async () => {
        store.dispatch(clearCredentials());
    });
});

describe('push token', () => {
    it('is sent once, even after the profile refreshes', async () => {
        await AsyncStorage.setItem('userInfo', JSON.stringify(testUser));
        const calls = mockApi({
            'GET /users/profile': { body: { ...testUser, name: 'New Name' } },
            'POST /users/push-token': { body: {} },
        });
        await render(<RootLayout />);

        await waitFor(() => expect(store.getState().auth.userInfo?.name).toBe('New Name'));
        await act(async () => {});
        expect(calls.filter((call) => call.route === 'POST /users/push-token')).toEqual([
            { route: 'POST /users/push-token', body: { pushToken: 'push-token' } },
        ]);
        expect(registerForPushNotificationsAsync).toHaveBeenCalledTimes(1);
    });

    it('is not asked for while signed out', async () => {
        await render(<RootLayout />);
        await screen.findByText('App screens');
        expect(registerForPushNotificationsAsync).not.toHaveBeenCalled();
    });
});
