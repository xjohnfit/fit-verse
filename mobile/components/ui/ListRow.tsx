import type { LucideIcon } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { useTheme } from '@/hooks/useTheme';
import { spacing, textStyles } from '@/lib/theme';

type ListRowProps = {
    title: string;
    subtitle?: string;
    icon?: LucideIcon;
    onPress: () => void;
    variant?: 'default' | 'destructive';
    // The chevron means "opens a screen", so turn it off for actions like Log out
    showChevron?: boolean;
    disabled?: boolean;
};

export default function ListRow({
    title,
    subtitle,
    icon: Icon,
    onPress,
    variant = 'default',
    showChevron = true,
    disabled = false,
}: ListRowProps) {
    const { colors } = useTheme();
    const titleColor = variant === 'destructive' ? colors.destructive : colors.foreground;

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
            style={({ pressed }) => [
                styles.row,
                pressed && styles.pressed,
                disabled && styles.disabled,
            ]}
        >
            {Icon && <Icon size={24} color={titleColor} />}

            {/* Title and subtitle */}
            <View style={styles.text}>
                <Text style={[textStyles.bodyStrong, { color: titleColor }]}>{title}</Text>
                {!!subtitle && (
                    <Text style={[textStyles.small, { color: colors.mutedForeground }]}>
                        {subtitle}
                    </Text>
                )}
            </View>

            {showChevron && <ChevronRight size={20} color={colors.mutedForeground} />}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        minHeight: 56,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.sm,
    },
    text: { flex: 1 },
    pressed: { opacity: 0.8 },
    disabled: { opacity: 0.5 },
});
