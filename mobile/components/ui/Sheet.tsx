import type { ReactNode } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import X from 'lucide-react-native/icons/x';
import IconButton from '@/components/ui/IconButton';
import { useTheme } from '@/hooks/useTheme';
import { radius, spacing, textStyles } from '@/lib/theme';

type SheetProps = {
    visible: boolean;
    onClose: () => void;
    title: string;
    subtitle?: string;
    children: ReactNode;
};

export default function Sheet({ visible, onClose, title, subtitle, children }: SheetProps) {
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();

    return (
        // onRequestClose is Android's back button
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            {/* Moves the sheet up when the keyboard opens */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={styles.container}
            >
                {/* Backdrop: screen readers skip it and use the Close button */}
                <Pressable
                    testID="sheet-backdrop"
                    aria-hidden
                    onPress={onClose}
                    style={[StyleSheet.absoluteFill, { backgroundColor: colors.overlay }]}
                />

                {/* Screen readers stay inside the sheet while it's open */}
                <View
                    accessibilityViewIsModal
                    onAccessibilityEscape={onClose}
                    style={[
                        styles.sheet,
                        {
                            backgroundColor: colors.card,
                            // Room for the home bar, or a normal gap on phones without one
                            paddingBottom: Math.max(insets.bottom, spacing.lg),
                        },
                    ]}
                >
                    {/* Title and close button */}
                    <View style={styles.header}>
                        <View style={styles.titles}>
                            <Text
                                accessibilityRole="header"
                                style={[textStyles.h2, { color: colors.foreground }]}
                            >
                                {title}
                            </Text>
                            {!!subtitle && (
                                <Text style={[textStyles.small, { color: colors.mutedForeground }]}>
                                    {subtitle}
                                </Text>
                            )}
                        </View>
                        <IconButton icon={X} label="Close" onPress={onClose} />
                    </View>

                    {children}
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'flex-end' },
    sheet: {
        gap: spacing.sm,
        maxHeight: '90%',
        paddingTop: spacing.md,
        borderTopLeftRadius: radius.lg,
        borderTopRightRadius: radius.lg,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingLeft: spacing.lg,
        paddingRight: spacing.xs,
    },
    titles: { flex: 1 },
});
