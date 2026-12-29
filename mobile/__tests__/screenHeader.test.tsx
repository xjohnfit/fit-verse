import { render, screen, userEvent } from '@testing-library/react-native';
import { Text } from 'react-native';
import ScreenHeader from '@/components/ui/ScreenHeader';

// Navigation: record when the header goes back
const mockBack = jest.fn();
jest.mock('expo-router', () => ({ useRouter: () => ({ back: mockBack }) }));

beforeEach(() => mockBack.mockClear());

describe('ScreenHeader', () => {
    it('shows the title, subtitle and action', async () => {
        await render(
            <ScreenHeader title="Settings" subtitle="Account" action={<Text>Save</Text>} />,
        );

        expect(screen.getByRole('header', { name: 'Settings' })).toBeOnTheScreen();
        expect(screen.getByText('Account')).toBeOnTheScreen();
        expect(screen.getByText('Save')).toBeOnTheScreen();
    });

    it('goes back', async () => {
        await render(<ScreenHeader title="Settings" />);

        await userEvent.setup().press(screen.getByRole('button', { name: 'Go back' }));

        expect(mockBack).toHaveBeenCalledTimes(1);
    });

    it('calls onBack instead when the screen passes one', async () => {
        const onBack = jest.fn();
        await render(<ScreenHeader title="Settings" onBack={onBack} />);

        await userEvent.setup().press(screen.getByRole('button', { name: 'Go back' }));

        expect(onBack).toHaveBeenCalledTimes(1);
        expect(mockBack).not.toHaveBeenCalled();
    });
});
