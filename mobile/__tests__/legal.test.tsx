import { Linking } from 'react-native';
import { render, screen, userEvent } from '@testing-library/react-native';
import EulaScreen from '@/app/EULA';
import PrivacyPolicyScreen from '@/app/privacyPolicy';
import TermsOfServiceScreen from '@/app/TermsOfService';

// Navigation: record where the links go
const mockPush = jest.fn();
jest.mock('expo-router', () => ({
    useRouter: () => ({ push: mockPush, back: jest.fn() }),
}));

// The notch and home bar sizes, which only a real phone knows
jest.mock('react-native-safe-area-context', () => ({
    useSafeAreaInsets: () => ({ top: 59, bottom: 34, left: 0, right: 0 }),
}));

const openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(true);

beforeEach(() => {
    mockPush.mockClear();
    openURL.mockClear();
});

describe('legal screens', () => {
    it.each([
        ['Terms of Service', TermsOfServiceScreen, 'December 29, 2026', 15],
        ['Privacy Policy', PrivacyPolicyScreen, 'December 29, 2026', 12],
        ['End User License Agreement', EulaScreen, 'December 29, 2026', 12],
    ])('shows the %s with its date and every section', async (title, Screen, date, sections) => {
        await render(<Screen />);

        expect(screen.getByRole('header', { name: title })).toBeOnTheScreen();
        expect(screen.getByText(`Last updated: ${date}`)).toBeOnTheScreen();
        expect(screen.getAllByRole('header', { name: /^\d+\. / })).toHaveLength(sections);
    });

    it('opens the privacy policy from the terms', async () => {
        await render(<TermsOfServiceScreen />);

        await userEvent
            .setup()
            .press(screen.getByRole('link', { name: 'Read the Privacy Policy' }));

        expect(mockPush).toHaveBeenCalledWith('/privacyPolicy');
    });

    it('opens an email from the EULA', async () => {
        await render(<EulaScreen />);

        await userEvent
            .setup()
            .press(screen.getByRole('link', { name: 'contact@codewithxjohn.com' }));

        expect(openURL).toHaveBeenCalledWith('mailto:contact@codewithxjohn.com');
    });
});
