import { fireEvent, render, screen } from '@testing-library/react-native';
import Avatar from '@/components/ui/Avatar';

// The avatar is hidden from screen readers, so the tests have to ask for it
const hidden = { includeHiddenElements: true };

describe('Avatar', () => {
    it('shows the initials when there is no photo', async () => {
        await render(<Avatar name="Maria Silva" />);

        expect(screen.getByText('MS', hidden)).toBeOnTheScreen();
    });

    it('shows the photo when there is one', async () => {
        await render(<Avatar name="Maria Silva" photo="https://example.com/a.jpg" />);

        expect(screen.getByTestId('avatar-photo', hidden)).toBeOnTheScreen();
        expect(screen.queryByText('MS', hidden)).not.toBeOnTheScreen();
    });

    it('falls back to the initials when the photo fails, and tries a new photo', async () => {
        await render(<Avatar name="Maria Silva" photo="https://example.com/broken.jpg" />);

        await fireEvent(screen.getByTestId('avatar-photo', hidden), 'error', {
            nativeEvent: { error: 'Not found' },
        });
        expect(screen.getByText('MS', hidden)).toBeOnTheScreen();

        await screen.rerender(<Avatar name="Maria Silva" photo="https://example.com/new.jpg" />);
        expect(screen.getByTestId('avatar-photo', hidden)).toBeOnTheScreen();
    });
});
