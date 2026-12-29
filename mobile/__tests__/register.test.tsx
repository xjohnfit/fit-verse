import { screen, userEvent, waitFor } from '@testing-library/react-native';
import Toast from 'react-native-toast-message';
import RegisterScreen from '@/app/register';
import { mockApi } from '@/test-utils/mockApi';
import { renderWithStore, testUser } from '@/test-utils/renderWithStore';

// Navigation: record where the screen tries to go
const mockPush = jest.fn();
const mockReplace = jest.fn();
jest.mock('expo-router', () => ({
    useRouter: () => ({ push: mockPush, replace: mockReplace, back: jest.fn() }),
}));

// The notch and home bar sizes, which only a real phone knows
jest.mock('react-native-safe-area-context', () => ({
    useSafeAreaInsets: () => ({ top: 59, bottom: 34, left: 0, right: 0 }),
}));

const showToast = jest.spyOn(Toast, 'show').mockImplementation(() => {});

beforeEach(() => {
    mockPush.mockClear();
    mockReplace.mockClear();
    showToast.mockClear();
});

const submit = () =>
    userEvent.setup().press(screen.getByRole('button', { name: 'Create account' }));

async function fillAndSubmit() {
    const user = userEvent.setup();
    await user.type(screen.getByLabelText('Full name'), 'Maya Santos');
    await user.type(screen.getByLabelText('Username'), 'maya.lifts');
    await user.type(screen.getByLabelText('Email'), 'maya@example.com');
    await user.type(screen.getByLabelText('Password'), 'secret123');
    await user.type(screen.getByLabelText('Confirm password'), 'secret123');
    await user.press(screen.getByRole('radio', { name: 'Female' }));
    await user.press(screen.getByRole('checkbox'));
    await submit();
}

describe('sign up', () => {
    it('creates the account, saves the user and opens the dashboard', async () => {
        const calls = mockApi({ 'POST /auth/register': { status: 201, body: testUser } });
        const store = await renderWithStore(<RegisterScreen />);

        await fillAndSubmit();

        await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/(tabs)/dashboard'));
        // The second password and the checkbox stay on the phone
        expect(calls).toEqual([
            {
                route: 'POST /auth/register',
                body: {
                    name: 'Maya Santos',
                    username: 'maya.lifts',
                    email: 'maya@example.com',
                    password: 'secret123',
                    gender: 'female',
                },
            },
        ]);
        expect(store.getState().auth).toEqual({ userInfo: testUser, isAuthenticated: true });
    });

    it('shows what is missing, only after the first try', async () => {
        const calls = mockApi({});
        await renderWithStore(<RegisterScreen />);
        expect(screen.queryByText('Choose one')).toBeNull();

        await submit();

        expect(screen.getByText('Enter your name')).toBeOnTheScreen();
        expect(screen.getByText('Choose one')).toBeOnTheScreen();
        expect(screen.getByText('Agree to the terms to continue')).toBeOnTheScreen();
        expect(calls).toEqual([]);

        // Each error goes away as soon as its field is right
        await userEvent.setup().press(screen.getByRole('radio', { name: 'Other' }));
        expect(screen.queryByText('Choose one')).toBeNull();
    });

    it.each([
        ['Username already in use', 'Username', 'That username is taken'],
        ['User already exists', 'Email', 'That email already has an account'],
    ])('shows "%s" under %s, until it changes', async (message, field, error) => {
        mockApi({ 'POST /auth/register': { status: 500, body: { message } } });
        await renderWithStore(<RegisterScreen />);

        await fillAndSubmit();

        expect(await screen.findByText(error)).toBeOnTheScreen();
        expect(mockReplace).not.toHaveBeenCalled();

        await userEvent.setup().type(screen.getByLabelText(field), '2');
        expect(screen.queryByText(error)).toBeNull();
    });

    it('shows a toast when the server fails', async () => {
        mockApi({ 'POST /auth/register': { status: 500, body: { message: 'Server error' } } });
        await renderWithStore(<RegisterScreen />);

        await fillAndSubmit();

        await waitFor(() =>
            expect(showToast).toHaveBeenCalledWith(
                expect.objectContaining({ text1: "Couldn't create your account" }),
            ),
        );
    });

    it.each([
        ['Terms of Service', '/TermsOfService'],
        ['EULA', '/EULA'],
        ['Privacy Policy', '/privacyPolicy'],
    ])('opens the %s on top, so the form keeps its text', async (name, path) => {
        await renderWithStore(<RegisterScreen />);

        await userEvent.setup().press(screen.getByText(name));

        expect(mockPush).toHaveBeenCalledWith(path);
    });
});
