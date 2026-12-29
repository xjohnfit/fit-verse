import { useColorScheme } from 'react-native';
import { colors } from '@/lib/theme';

// One object per mode, so useMemo only runs again when the mode changes
const themes = {
    dark: { isDark: true, colors: colors.dark },
    light: { isDark: false, colors: colors.light },
};

// The colors for the phone's current dark or light setting
export function useTheme() {
    return useColorScheme() === 'dark' ? themes.dark : themes.light;
}
