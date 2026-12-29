import { render, screen, userEvent } from '@testing-library/react-native';
import Button from '@/components/ui/Button';

describe('Button', () => {
    it('calls onPress when pressed', async () => {
        const onPress = jest.fn();
        await render(<Button label="Save" onPress={onPress} />);

        await userEvent.setup().press(screen.getByRole('button', { name: 'Save' }));

        expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('ignores presses when disabled', async () => {
        const onPress = jest.fn();
        await render(<Button label="Save" onPress={onPress} disabled />);

        const button = screen.getByRole('button', { name: 'Save' });
        await userEvent.setup().press(button);

        expect(button).toBeDisabled();
        expect(onPress).not.toHaveBeenCalled();
    });

    it('is busy and ignores presses while loading', async () => {
        const onPress = jest.fn();
        await render(<Button label="Save" onPress={onPress} loading />);

        const button = screen.getByRole('button', { name: 'Save' });
        await userEvent.setup().press(button);

        expect(button).toBeBusy();
        expect(button).toBeDisabled();
        expect(onPress).not.toHaveBeenCalled();
    });
});
