import { render, screen, userEvent } from '@testing-library/react-native';
import TextField from '@/components/ui/TextField';

describe('TextField', () => {
    it('is found by its label and reports what is typed', async () => {
        const onChangeText = jest.fn();
        await render(<TextField label="Email" onChangeText={onChangeText} />);

        await userEvent.setup().type(screen.getByLabelText('Email'), 'a@b.co');

        expect(onChangeText).toHaveBeenLastCalledWith('a@b.co');
    });

    it('shows the error instead of the helper text, and tells screen readers', async () => {
        await render(<TextField label="Email" helper="We never share it" error="Email is taken" />);

        expect(screen.getByText('Email is taken')).toBeOnTheScreen();
        expect(screen.queryByText('We never share it')).not.toBeOnTheScreen();
        expect(screen.getByLabelText('Email')).toHaveProp('accessibilityHint', 'Email is taken');
    });

    it('hides a password until the eye button is pressed', async () => {
        await render(<TextField label="Password" secureTextEntry />);
        const input = screen.getByLabelText('Password');
        expect(input).toHaveProp('secureTextEntry', true);

        await userEvent.setup().press(screen.getByRole('button', { name: 'Show password' }));

        expect(input).toHaveProp('secureTextEntry', false);
        expect(screen.getByRole('button', { name: 'Hide password' })).toBeOnTheScreen();
    });

    it('cannot be typed in when disabled', async () => {
        const onChangeText = jest.fn();
        await render(<TextField label="Email" onChangeText={onChangeText} disabled />);

        await userEvent.setup().type(screen.getByLabelText('Email'), 'a@b.co');

        expect(onChangeText).not.toHaveBeenCalled();
    });
    it('does not capitalize or correct a visible password', async () => {
        await render(<TextField label="Password" secureTextEntry />);

        await userEvent.setup().press(screen.getByRole('button', { name: 'Show password' }));

        expect(screen.getByLabelText('Password')).toHaveProp('autoCapitalize', 'none');
        expect(screen.getByLabelText('Password')).toHaveProp('autoCorrect', false);
    });
    it('can be marked wrong without a message', async () => {
        await render(<TextField label="Email" helper="We never share it" invalid />);

        expect(screen.getByText('We never share it')).toBeOnTheScreen();
        expect(screen.getByLabelText('Email').parent).toHaveStyle({ borderWidth: 2 });
    });
});
