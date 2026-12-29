import { render, screen, userEvent } from '@testing-library/react-native';
import Checkbox from '@/components/ui/Checkbox';

describe('Checkbox', () => {
    it.each([true, false])('when checked is %s, a press reports the opposite', async (checked) => {
        const onChange = jest.fn();
        await render(<Checkbox label="Remember me" checked={checked} onChange={onChange} />);
        const box = screen.getByRole('checkbox', { name: 'Remember me', checked });

        await userEvent.setup().press(box);

        expect(onChange).toHaveBeenCalledWith(!checked);
    });
});
