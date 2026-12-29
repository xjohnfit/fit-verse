import { render, screen, userEvent } from '@testing-library/react-native';
import SegmentedControl from '@/components/ui/SegmentedControl';

const options: { value: 'all' | 'following'; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'following', label: 'Following' },
];

describe('SegmentedControl', () => {
    it('marks only the current option as selected', async () => {
        await render(<SegmentedControl options={options} value="all" onChange={jest.fn()} />);

        expect(screen.getByRole('button', { name: 'All' })).toBeSelected();
        expect(screen.getByRole('button', { name: 'Following' })).not.toBeSelected();
    });

    it('reports the option that was pressed', async () => {
        const onChange = jest.fn();
        await render(<SegmentedControl options={options} value="all" onChange={onChange} />);

        await userEvent.setup().press(screen.getByRole('button', { name: 'Following' }));

        expect(onChange).toHaveBeenCalledWith('following');
    });
});
