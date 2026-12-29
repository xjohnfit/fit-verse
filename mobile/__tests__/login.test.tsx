import { screen, userEvent, waitFor } from '@testing-library/react-native';
import Toast from 'react-native-toast-message';
import LoginScreen from '@/app/login';
import { mockApi } from '@/test-utils/mockApi';
import { renderWithStore, testUser } from '@/test-utils/renderWithStore';

// Navigation: record where the screen tries to go
const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
    useRouter: () => ({ replace: mockReplace, back: jest.fn() }),
}));

// The notch and home bar sizes, which only a real phone knows
jest.mock('react-native-safe-area-context', () => ({
    useSafeAreaInsets: () => ({ top: 59, bottom: 34, left: 0, right: 0 }),
}));

const showToast = jest.spyOn(Toast, 'show').mockImplementation(() => {});

beforeEach(() => {
    mockReplace.mockClear();
    showToast.mockClear();
});

async function fillAndSubmit(email = 'test@example.com') {
    const user = userEvent.setup();
    await user.type(screen.getByLabelText('Email'), email);
    await user.type(screen.getByLabelText('Password'), 'secret123');
    await user.press(screen.getByRole('button', { name: 'Sign in' }));
}

describe('sign in', () => {
    it('sends the email and password, saves the user and opens the dashboard', async () => {
        const calls = mockApi({ 'POST /auth/login': { body: testUser } });
        const store = await renderWithStore(<LoginScreen />);

        // The space at the end is what autofill often adds
        await fillAndSubmit('test@example.com ');

        await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/(tabs)/dashboard'));
        expect(calls).toEqual([
            {
                route: 'POST /auth/login',
                body: { email: 'test@example.com', password: 'secret123' },
            },
        ]);
        expect(store.getState().auth).toEqual({ userInfo: testUser, isAuthenticated: true });
    });

    it('shows a wrong password under the field, until the user types again', async () => {
        mockApi({
            'POST /auth/login': { status: 400, body: { message: 'Invalid E-mail or Password' } },
        });
        const store = await renderWithStore(<LoginScreen />);

        await fillAndSubmit();

        expect(await screen.findByText('Wrong email or password. Try again.')).toBeOnTheScreen();
        expect(mockReplace).not.toHaveBeenCalled();
        expect(store.getState().auth.isAuthenticated).toBe(false);

        await userEvent.setup().type(screen.getByLabelText('Password'), '4');
        expect(screen.queryByText('Wrong email or password. Try again.')).toBeNull();
    });

    it('does not blame the password when the server fails', async () => {
        mockApi({ 'POST /auth/login': { status: 500, body: { message: 'Server error' } } });
        await renderWithStore(<LoginScreen />);

        await fillAndSubmit();

        await waitFor(() =>
            expect(showToast).toHaveBeenCalledWith(expect.objectContaining({ type: 'error' })),
        );
        expect(screen.queryByText('Wrong email or password. Try again.')).toBeNull();
    });

    it('asks for both fields before calling the API', async () => {
        const calls = mockApi({});
        await renderWithStore(<LoginScreen />);

        await userEvent.setup().press(screen.getByRole('button', { name: 'Sign in' }));

        expect(screen.getByText('Enter your email')).toBeOnTheScreen();
        expect(screen.getByText('Enter your password')).toBeOnTheScreen();
        expect(calls).toEqual([]);
    });

    it('links to sign up', async () => {
        await renderWithStore(<LoginScreen />);

        await userEvent.setup().press(screen.getByRole('link', { name: 'Create account' }));

        expect(mockReplace).toHaveBeenCalledWith('/register');
    });
});
