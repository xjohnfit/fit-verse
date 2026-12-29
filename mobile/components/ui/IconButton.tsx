import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { radius } from '@/lib/theme';

type IconButtonProps = {
    icon: LucideIcon;
    // Read out by screen readers, because there's no visible text
    label: string;
    onPress: () => void;
    variant?: 'ghost' | 'muted' | 'primary' | 'subtle';
    disabled?: boolean;
};

export default function IconButton({
    icon: Icon,
    label,
    onPress,
    variant = 'ghost',
    disabled = false,
}: IconButtonProps) {
    const { colors } = useTheme();

    // Background and icon color for each variant
    const palette = {
        ghost: { background: 'transparent', icon: colors.foreground },
        muted: { background: colors.muted, icon: colors.foreground },
        primary: { background: colors.primary, icon: colors.primaryForeground },
        subtle: { background: 'transparent', icon: colors.mutedForeground },
    }[variant];

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={label}
            style={({ pressed }) => [
                styles.button,
                { backgroundColor: palette.background },
                pressed && styles.pressed,
                disabled && styles.disabled,
            ]}
        >
            <Icon size={24} color={palette.icon} />
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.md,
    },
    pressed: { opacity: 0.8 },
    disabled: { opacity: 0.5 },
});
