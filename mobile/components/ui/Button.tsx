import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { radius, spacing, textStyles } from '@/lib/theme';

type ButtonProps = {
    label: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'destructive';
    disabled?: boolean;
    loading?: boolean;
};

export default function Button({
    label,
    onPress,
    variant = 'primary',
    disabled = false,
    loading = false,
}: ButtonProps) {
    const { colors } = useTheme();

    // Background and text color for each variant
    const palette = {
        primary: { background: colors.primary, text: colors.primaryForeground },
        secondary: { background: colors.muted, text: colors.foreground },
        destructive: { background: colors.destructive, text: colors.destructiveForeground },
    }[variant];

    // A loading button keeps its colors, a disabled one turns gray
    const isGray = disabled && !loading;
    const backgroundColor = isGray ? colors.muted : palette.background;
    const textColor = isGray ? colors.mutedForeground : palette.text;

    return (
        <Pressable
            onPress={onPress}
            // Loading also blocks presses, so a double tap can't send twice
            disabled={disabled || loading}
            accessibilityRole="button"
            accessibilityLabel={label}
            accessibilityState={{ busy: loading }}
            style={({ pressed }) => [styles.button, { backgroundColor }, pressed && styles.pressed]}
        >
            {loading && <ActivityIndicator size="small" color={textColor} />}
            <Text style={[styles.label, { color: textColor }]}>{label}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.sm,
        minHeight: 48,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.md,
        borderRadius: radius.md,
    },
    pressed: { opacity: 0.8 },
    label: { ...textStyles.bodyStrong, flexShrink: 1, textAlign: 'center' },
});
