import { render, screen, userEvent } from '@testing-library/react-native';
import ListRow from '@/components/ui/ListRow';

describe('ListRow', () => {
    it('reads out the title and subtitle together, and calls onPress', async () => {
        const onPress = jest.fn();
        await render(<ListRow title="Preferences" subtitle="Units" onPress={onPress} />);

        await userEvent.setup().press(screen.getByRole('button', { name: 'Preferences, Units' }));

        expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('ignores presses when disabled', async () => {
        const onPress = jest.fn();
        await render(<ListRow title="Log out" onPress={onPress} disabled />);

        await userEvent.setup().press(screen.getByRole('button', { name: 'Log out' }));

        expect(onPress).not.toHaveBeenCalled();
    });
});
