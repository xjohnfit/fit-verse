import { useMemo, type ReactNode } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ScreenHeader from '@/components/ui/ScreenHeader';
import { useTheme } from '@/hooks/useTheme';
import { spacing, textStyles, type ThemeColors } from '@/lib/theme';

type AuthScreenProps = {
    title: string;
    children: ReactNode;
    // The line at the bottom, such as "New to FitVerse? Create account"
    switchText: string;
    switchLabel: string;
    onSwitch: () => void;
};

// The layout sign in and sign up share
export default function AuthScreen({
    title,
    children,
    switchText,
    switchLabel,
    onSwitch,
}: AuthScreenProps) {
    const insets = useSafeAreaInsets();
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={[styles.screen, { paddingTop: insets.top }]}
        >
            <ScreenHeader title={title} />

            <ScrollView
                // The first tap on a button works while the keyboard is open
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={[
                    styles.content,
                    { paddingBottom: insets.bottom + spacing.xxl },
                ]}
            >
                {children}

                {/* Link to the other screen */}
                <View style={styles.switchRow}>
                    <Text style={styles.switchText}>{switchText}</Text>
                    <Pressable
                        onPress={onSwitch}
                        accessibilityRole="link"
                        style={styles.switchButton}
                    >
                        <Text style={styles.switchLabel}>{switchLabel}</Text>
                    </Pressable>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        screen: { flex: 1, backgroundColor: colors.background },
        content: {
            gap: spacing.lg,
            paddingTop: spacing.sm,
            paddingHorizontal: spacing.lg,
        },

        // Link to the other screen
        switchRow: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: spacing.xs,
        },
        switchText: { ...textStyles.small, color: colors.mutedForeground },
        switchButton: { minHeight: 44, justifyContent: 'center' },
        switchLabel: { ...textStyles.smallStrong, color: colors.link },
    });
