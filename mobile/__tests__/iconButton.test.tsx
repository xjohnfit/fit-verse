import { render, screen, userEvent } from '@testing-library/react-native';
import Trash from 'lucide-react-native/icons/trash';
import IconButton from '@/components/ui/IconButton';

describe('IconButton', () => {
    it('is found by its label and calls onPress', async () => {
        const onPress = jest.fn();
        await render(<IconButton icon={Trash} label="Delete post" onPress={onPress} />);

        await userEvent.setup().press(screen.getByRole('button', { name: 'Delete post' }));

        expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('ignores presses when disabled', async () => {
        const onPress = jest.fn();
        await render(<IconButton icon={Trash} label="Delete post" onPress={onPress} disabled />);

        await userEvent.setup().press(screen.getByRole('button', { name: 'Delete post' }));

        expect(onPress).not.toHaveBeenCalled();
    });
});
