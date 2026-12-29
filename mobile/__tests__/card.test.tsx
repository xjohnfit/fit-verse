import * as ReactNative from 'react-native';
import { render, screen } from '@testing-library/react-native';
import Card from '@/components/ui/Card';
import { colors } from '@/lib/theme';

describe('Card', () => {
    afterEach(() => jest.restoreAllMocks());

    it.each(['dark', 'light'] as const)('uses the %s colors', async (mode) => {
        jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(mode);
        await render(<Card testID="card" />);

        expect(screen.getByTestId('card')).toHaveStyle({ backgroundColor: colors[mode].card });
    });

    it('lets a screen change its style', async () => {
        await render(<Card testID="card" style={{ padding: 0 }} />);

        expect(screen.getByTestId('card')).toHaveStyle({ padding: 0 });
    });
});
