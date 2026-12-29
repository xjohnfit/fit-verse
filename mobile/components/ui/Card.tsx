import { StyleSheet, View, type ViewProps } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { radius, spacing } from '@/lib/theme';

export default function Card({ style, ...viewProps }: ViewProps) {
    const { colors } = useTheme();

    return (
        <View
            {...viewProps}
            style={[
                styles.card,
                { backgroundColor: colors.card, borderColor: colors.border },
                // The screen's own style comes last, so it can change the gap or padding
                style,
            ]}
        />
    );
}

const styles = StyleSheet.create({
    card: {
        gap: spacing.md,
        padding: spacing.lg,
        borderWidth: 1,
        borderRadius: radius.lg,
    },
});
