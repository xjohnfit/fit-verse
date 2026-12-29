import { render, screen, userEvent } from '@testing-library/react-native';
import EmptyState from '@/components/ui/EmptyState';

describe('EmptyState', () => {
    it('shows the title and message, with no button by default', async () => {
        await render(<EmptyState title="No posts yet" message="Follow someone" />);

        expect(screen.getByText('No posts yet')).toBeOnTheScreen();
        expect(screen.getByText('Follow someone')).toBeOnTheScreen();
        expect(screen.queryByRole('button')).not.toBeOnTheScreen();
    });

    it('runs the action when its button is pressed', async () => {
        const onPress = jest.fn();
        await render(
            <EmptyState
                title="No posts yet"
                message="Follow someone"
                action={{ label: 'Create a post', onPress }}
            />,
        );

        await userEvent.setup().press(screen.getByRole('button', { name: 'Create a post' }));

        expect(onPress).toHaveBeenCalledTimes(1);
    });
});
