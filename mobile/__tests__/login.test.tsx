import { screen, userEvent, waitFor } from '@testing-library/react-native';
import LoginScreen from '@/app/login';
import { mockApi } from '@/test-utils/mockApi';
import { renderWithStore, testUser } from '@/test-utils/renderWithStore';

// Navigation: record where the screen tries to go
const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
    useRouter: () => ({ replace: mockReplace, push: jest.fn() }),
}));

const mockAlert = jest.fn();

beforeEach(() => {
    mockReplace.mockClear();
    mockAlert.mockClear();
    globalThis.alert = mockAlert;
});

async function fillAndSubmit() {
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText('Enter your email address'), 'test@example.com');
    await user.type(screen.getByPlaceholderText('Enter your password'), 'secret123');
    await user.press(screen.getByText('Sign In'));
}

describe('sign in', () => {
    it('sends the email and password, saves the user and opens the dashboard', async () => {
        const calls = mockApi({ 'POST /auth/login': { body: testUser } });
        const store = await renderWithStore(<LoginScreen />);

        await fillAndSubmit();

        await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/(tabs)/dashboard'));
        expect(calls).toEqual([
            {
                route: 'POST /auth/login',
                body: { email: 'test@example.com', password: 'secret123' },
            },
        ]);
        expect(store.getState().auth).toEqual({ userInfo: testUser, isAuthenticated: true });
    });

    it('shows the error from the API and stays signed out', async () => {
        mockApi({
            'POST /auth/login': { status: 400, body: { message: 'Invalid E-mail or Password' } },
        });
        const store = await renderWithStore(<LoginScreen />);

        await fillAndSubmit();

        await waitFor(() => expect(mockAlert).toHaveBeenCalledWith('Invalid E-mail or Password'));
        expect(mockReplace).not.toHaveBeenCalled();
        expect(store.getState().auth.isAuthenticated).toBe(false);
    });

    it('asks for both fields before calling the API', async () => {
        const calls = mockApi({});
        await renderWithStore(<LoginScreen />);

        await userEvent.setup().press(screen.getByText('Sign In'));

        expect(mockAlert).toHaveBeenCalledWith('Please fill in all fields');
        expect(calls).toEqual([]);
    });
});
