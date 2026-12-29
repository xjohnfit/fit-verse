import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Check from 'lucide-react-native/icons/check';
import { useTheme } from '@/hooks/useTheme';
import { radius, spacing, textStyles, type ThemeColors } from '@/lib/theme';

type CheckboxProps = {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    // For a screen that shows its own text, such as one with links in it
    hideLabel?: boolean;
    disabled?: boolean;
};

export default function Checkbox({
    label,
    checked,
    onChange,
    hideLabel = false,
    disabled = false,
}: CheckboxProps) {
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);

    return (
        <Pressable
            onPress={() => onChange(!checked)}
            disabled={disabled}
            // Without its text the box is only 24px wide, so widen the touch target
            hitSlop={hideLabel ? { left: 10, right: 10 } : undefined}
            accessibilityRole="checkbox"
            accessibilityLabel={label}
            accessibilityState={{ checked }}
            style={styles.row}
        >
            <View style={[styles.box, checked && styles.boxChecked]}>
                {checked && <Check size={16} color={colors.primaryForeground} />}
            </View>
            {!hideLabel && <Text style={styles.label}>{label}</Text>}
        </Pressable>
    );
}

const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        // 44px is the smallest comfortable touch target
        row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 44 },
        box: {
            width: 24,
            height: 24,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1.5,
            borderColor: colors.mutedForeground,
            borderRadius: radius.sm,
            backgroundColor: colors.muted,
        },
        boxChecked: { borderColor: colors.primary, backgroundColor: colors.primary },
        label: { ...textStyles.small, flexShrink: 1, color: colors.foreground },
    });
