import { useMemo, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Info from 'lucide-react-native/icons/info';
import Card from '@/components/ui/Card';
import ScreenHeader from '@/components/ui/ScreenHeader';
import { useTheme } from '@/hooks/useTheme';
import { spacing, textStyles, type ThemeColors } from '@/lib/theme';

type LegalScreenProps = {
    title: string;
    lastUpdated: string;
    // The card at the top
    noticeTitle: string;
    notice: string;
    children: ReactNode;
};

// The layout the terms, privacy policy and EULA share
export default function LegalScreen({
    title,
    lastUpdated,
    noticeTitle,
    notice,
    children,
}: LegalScreenProps) {
    const insets = useSafeAreaInsets();
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);

    return (
        <View style={[styles.screen, { paddingTop: insets.top }]}>
            <ScreenHeader title={title} subtitle={`Last updated: ${lastUpdated}`} />

            <ScrollView
                contentContainerStyle={[
                    styles.content,
                    { paddingBottom: insets.bottom + spacing.xxl },
                ]}
            >
                <Card style={styles.notice}>
                    <Info size={24} color={colors.secondary} />
                    <View style={styles.noticeTexts}>
                        <Text style={styles.noticeTitle}>{noticeTitle}</Text>
                        <Text style={styles.noticeText}>{notice}</Text>
                    </View>
                </Card>

                {children}
            </ScrollView>
        </View>
    );
}

const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.background },
        content: { gap: spacing.xl, paddingTop: spacing.sm, paddingHorizontal: spacing.lg },

        // The card at the top
        notice: { flexDirection: 'row' },
        noticeTexts: { flex: 1, gap: spacing.xs },
        noticeTitle: { ...textStyles.bodyStrong, color: colors.foreground },
        noticeText: { ...textStyles.small, color: colors.mutedForeground },
    });
