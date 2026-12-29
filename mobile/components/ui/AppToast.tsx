import { useEffect } from 'react';
import { AccessibilityInfo, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast, { type ToastConfig, type ToastConfigParams } from 'react-native-toast-message';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import CircleExclamationPoint from 'lucide-react-native/icons/circle-exclamation-point';
import Info from 'lucide-react-native/icons/info';
import { useTheme } from '@/hooks/useTheme';
import { radius, spacing, textStyles } from '@/lib/theme';

type ToastMessageProps = Pick<ToastConfigParams<unknown>, 'isVisible' | 'text1' | 'text2'> & {
    type: 'success' | 'error' | 'info';
};

function ToastMessage({ type, isVisible, text1, text2 }: ToastMessageProps) {
    const { colors } = useTheme();

    // Icon and icon color for each type
    const { Icon, color } = {
        success: { Icon: CircleCheck, color: colors.link },
        error: { Icon: CircleExclamationPoint, color: colors.destructive },
        info: { Icon: Info, color: colors.secondary },
    }[type];

    // Screen readers don't notice a toast by themselves
    useEffect(() => {
        if (isVisible) {
            AccessibilityInfo.announceForAccessibility([text1, text2].filter(Boolean).join('. '));
        }
    }, [isVisible, text1, text2]);

    return (
        <View style={styles.container}>
            <View
                style={[styles.toast, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
                <Icon size={24} color={color} />

                {/* Message, with an optional second line */}
                <View style={styles.text}>
                    <Text style={[textStyles.smallStrong, { color: colors.foreground }]}>
                        {text1}
                    </Text>
                    {!!text2 && (
                        <Text style={[textStyles.small, { color: colors.mutedForeground }]}>
                            {text2}
                        </Text>
                    )}
                </View>
            </View>
        </View>
    );
}

// The types that Toast.show({ type }) can use
const config: ToastConfig = {
    success: (params) => <ToastMessage {...params} type="success" />,
    error: (params) => <ToastMessage {...params} type="error" />,
    info: (params) => <ToastMessage {...params} type="info" />,
};

// Rendered once, in app/_layout.tsx
export default function AppToast() {
    const insets = useSafeAreaInsets();
    return <Toast config={config} topOffset={insets.top + spacing.sm} />;
}

const styles = StyleSheet.create({
    container: { width: '100%', paddingHorizontal: spacing.lg },
    toast: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        borderWidth: 1,
        borderRadius: radius.md,
    },
    text: { flex: 1 },
});
