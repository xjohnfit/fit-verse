import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import ArrowLeft from 'lucide-react-native/icons/arrow-left';
import IconButton from '@/components/ui/IconButton';
import { useTheme } from '@/hooks/useTheme';
import { spacing, textStyles } from '@/lib/theme';

type ScreenHeaderProps = {
    title: string;
    subtitle?: string;
    // Replaces the normal "go back", for example to ask about unsaved changes
    onBack?: () => void;
    // Usually an IconButton
    action?: ReactNode;
};

export default function ScreenHeader({ title, subtitle, onBack, action }: ScreenHeaderProps) {
    const { colors } = useTheme();
    const router = useRouter();

    return (
        <View style={styles.header}>
            <IconButton
                icon={ArrowLeft}
                label="Go back"
                onPress={onBack ?? (() => router.back())}
            />

            {/* Title and subtitle */}
            <View style={styles.titles}>
                <Text
                    accessibilityRole="header"
                    numberOfLines={1}
                    style={[textStyles.h2, { color: colors.foreground }]}
                >
                    {title}
                </Text>
                {!!subtitle && (
                    <Text
                        numberOfLines={1}
                        style={[textStyles.caption, { color: colors.mutedForeground }]}
                    >
                        {subtitle}
                    </Text>
                )}
            </View>

            {action}
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        padding: spacing.sm,
    },
    titles: { flex: 1 },
});
