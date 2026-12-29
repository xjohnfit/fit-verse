import * as ReactNative from 'react-native';
import { renderHook } from '@testing-library/react-native';
import { useTheme } from '@/hooks/useTheme';
import { colors, type ThemeColors } from '@/lib/theme';

// WCAG contrast between two #RRGGBB colors, from 1 to 21
function luminance(hex: string) {
    const [r, g, b] = [1, 3, 5].map((start) => {
        const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
    const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (lighter + 0.05) / (darker + 0.05);
}

type ColorName = Exclude<keyof ThemeColors, 'folder'>;

// Text that can sit on any surface
const surfaces: ColorName[] = ['background', 'card', 'muted'];
const texts: ColorName[] = ['foreground', 'mutedForeground', 'link', 'secondary', 'destructive'];

const pairs: [ColorName, ColorName][] = [
    ...texts.flatMap((text) => surfaces.map((surface): [ColorName, ColorName] => [text, surface])),
    // Text on filled buttons
    ['primaryForeground', 'primary'],
    ['destructiveForeground', 'destructive'],
];

describe.each(['dark', 'light'] as const)('%s colors', (mode) => {
    const theme = colors[mode];

    // WCAG AA for text
    it.each(pairs)('%s on %s is at least 4.5 to 1', (text, surface) => {
        expect(contrast(theme[text], theme[surface])).toBeGreaterThanOrEqual(4.5);
    });

    // WCAG AA for icons
    it.each(Object.entries(theme.folder))('%s folder icon is at least 3 to 1', (_name, color) => {
        for (const surface of surfaces) {
            expect(contrast(color, theme[surface])).toBeGreaterThanOrEqual(3);
        }
    });
});

describe('useTheme', () => {
    afterEach(() => jest.restoreAllMocks());

    it.each(['dark', 'light'] as const)('follows the phone in %s mode', async (mode) => {
        jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(mode);
        const { result } = await renderHook(() => useTheme());
        expect(result.current).toEqual({ isDark: mode === 'dark', colors: colors[mode] });
    });
});
