import { StyleSheet, Text, View } from 'react-native';
import CircleExclamationPoint from 'lucide-react-native/icons/circle-exclamation-point';
import { useTheme } from '@/hooks/useTheme';
import { spacing, textStyles } from '@/lib/theme';

// The red message under a form field
export default function FieldError({ message }: { message: string }) {
    const { colors } = useTheme();

    return (
        <View style={styles.row}>
            <CircleExclamationPoint size={16} color={colors.destructive} />
            <Text style={[styles.message, { color: colors.destructive }]}>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    message: { ...textStyles.caption, flex: 1 },
});
