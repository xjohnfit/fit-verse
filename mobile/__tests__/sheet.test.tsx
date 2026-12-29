import { render, screen, userEvent } from '@testing-library/react-native';
import { Text } from 'react-native';
import Sheet from '@/components/ui/Sheet';

const onClose = jest.fn();

beforeEach(() => onClose.mockClear());

describe('Sheet', () => {
    it('shows its title and content only when visible', async () => {
        await render(
            <Sheet visible={false} onClose={onClose} title="More options">
                <Text>Block user</Text>
            </Sheet>,
        );
        expect(screen.queryByText('Block user')).not.toBeOnTheScreen();

        await screen.rerender(
            <Sheet visible onClose={onClose} title="More options">
                <Text>Block user</Text>
            </Sheet>,
        );
        expect(screen.getByRole('header', { name: 'More options' })).toBeOnTheScreen();
        expect(screen.getByText('Block user')).toBeOnTheScreen();
    });

    it('closes from the close button and from the backdrop', async () => {
        await render(
            <Sheet visible onClose={onClose} title="More options">
                <Text>Block user</Text>
            </Sheet>,
        );
        const user = userEvent.setup();

        await user.press(screen.getByRole('button', { name: 'Close' }));
        expect(onClose).toHaveBeenCalledTimes(1);

        await user.press(screen.getByTestId('sheet-backdrop', { includeHiddenElements: true }));
        expect(onClose).toHaveBeenCalledTimes(2);
    });
});
