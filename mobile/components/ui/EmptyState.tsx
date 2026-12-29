import type { LucideIcon } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import Inbox from 'lucide-react-native/icons/inbox';
import Button from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { radius, spacing, textStyles } from '@/lib/theme';

type EmptyStateProps = {
    title: string;
    message: string;
    icon?: LucideIcon;
    action?: { label: string; onPress: () => void };
};

export default function EmptyState({
    title,
    message,
    icon: Icon = Inbox,
    action,
}: EmptyStateProps) {
    const { colors } = useTheme();

    return (
        <View style={styles.container}>
            {/* Icon circle */}
            <View style={[styles.circle, { backgroundColor: colors.muted }]}>
                <Icon size={24} color={colors.foreground} />
            </View>

            {/* Title and message */}
            <View style={styles.text}>
                <Text style={[textStyles.h2, styles.centered, { color: colors.foreground }]}>
                    {title}
                </Text>
                <Text style={[textStyles.body, styles.centered, { color: colors.mutedForeground }]}>
                    {message}
                </Text>
            </View>

            {action && <Button label={action.label} onPress={action.onPress} />}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        gap: spacing.lg,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.xxl,
    },
    circle: {
        width: 64,
        height: 64,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
    },
    text: { gap: spacing.xs },
    centered: { textAlign: 'center' },
});
