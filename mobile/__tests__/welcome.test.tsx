import type * as ReactNative from 'react-native';
import { screen, userEvent } from '@testing-library/react-native';
import WelcomeScreen from '@/app/index';
import { renderWithStore, signedIn } from '@/test-utils/renderWithStore';

// Navigation: record where the buttons go, and show a redirect as text
const mockPush = jest.fn();
jest.mock('expo-router', () => {
    const { Text } = jest.requireActual<typeof ReactNative>('react-native');
    return {
        useRouter: () => ({ push: mockPush }),
        Redirect: ({ href }: { href: string }) => <Text>Redirect to {href}</Text>,
    };
});

// The notch and home bar sizes, which only a real phone knows
jest.mock('react-native-safe-area-context', () => ({
    useSafeAreaInsets: () => ({ top: 59, bottom: 34, left: 0, right: 0 }),
}));

beforeEach(() => mockPush.mockClear());

describe('welcome screen', () => {
    it.each([
        ['Create account', '/register'],
        ['Sign in', '/login'],
    ])('"%s" opens %s', async (name, path) => {
        await renderWithStore(<WelcomeScreen />);

        await userEvent.setup().press(screen.getByRole('button', { name }));

        expect(mockPush).toHaveBeenCalledWith(path);
    });

    it('sends a signed-in user to the dashboard', async () => {
        await renderWithStore(<WelcomeScreen />, signedIn);

        expect(screen.getByText('Redirect to /(tabs)/dashboard')).toBeOnTheScreen();
        expect(screen.queryByText('FITVERSE')).toBeNull();
    });
});
