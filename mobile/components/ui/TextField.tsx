import { useMemo, useState, type ComponentProps, type Ref } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import CircleExclamationPoint from 'lucide-react-native/icons/circle-exclamation-point';
import Eye from 'lucide-react-native/icons/eye';
import EyeOff from 'lucide-react-native/icons/eye-off';
import IconButton from '@/components/ui/IconButton';
import { useTheme } from '@/hooks/useTheme';
import { radius, spacing, textStyles, type ThemeColors } from '@/lib/theme';

// Every TextInput prop works, except the ones this component controls
type TextFieldProps = Omit<
    ComponentProps<typeof TextInput>,
    'style' | 'editable' | 'accessibilityLabel' | 'accessibilityHint'
> & {
    // Lets a screen focus the field
    ref?: Ref<TextInput>;
    label: string;
    helper?: string;
    error?: string;
    // Red border with no message, when another field explains the problem
    invalid?: boolean;
    disabled?: boolean;
};

export default function TextField({
    label,
    helper,
    error,
    invalid = false,
    disabled = false,
    secureTextEntry = false,
    onFocus,
    onBlur,
    ...inputProps
}: TextFieldProps) {
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    // An error replaces the helper text
    const message = error || helper;
    const isInvalid = invalid || !!error;

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <View
                style={[styles.box, isFocused && styles.boxFocused, isInvalid && styles.boxError]}
            >
                <TextInput
                    // A visible password is normal text, which iOS would capitalize and correct
                    autoCapitalize={secureTextEntry ? 'none' : undefined}
                    autoCorrect={secureTextEntry ? false : undefined}
                    {...inputProps}
                    editable={!disabled}
                    secureTextEntry={secureTextEntry && !isPasswordVisible}
                    onFocus={(event) => {
                        setIsFocused(true);
                        onFocus?.(event);
                    }}
                    onBlur={(event) => {
                        setIsFocused(false);
                        onBlur?.(event);
                    }}
                    placeholderTextColor={colors.mutedForeground}
                    accessibilityLabel={label}
                    accessibilityHint={message}
                    style={[styles.input, disabled && styles.inputDisabled]}
                />

                {/* Show or hide the password */}
                {secureTextEntry && (
                    <View style={styles.eye}>
                        <IconButton
                            icon={isPasswordVisible ? EyeOff : Eye}
                            label={isPasswordVisible ? 'Hide password' : 'Show password'}
                            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                            variant="subtle"
                        />
                    </View>
                )}
            </View>
            {/* Helper text or error */}
            {!!message && (
                <View style={styles.messageRow}>
                    {!!error && <CircleExclamationPoint size={16} color={colors.destructive} />}
                    <Text style={[styles.message, !!error && styles.messageError]}>{message}</Text>
                </View>
            )}
        </View>
    );
}

const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        container: { gap: spacing.sm },
        label: { ...textStyles.smallStrong, color: colors.foreground },

        // Input box: the thicker border takes 1px of padding, so the text doesn't move
        box: {
            flexDirection: 'row',
            alignItems: 'center',
            minHeight: 52,
            paddingHorizontal: spacing.lg,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: radius.md,
            backgroundColor: colors.muted,
        },
        boxFocused: {
            borderWidth: 2,
            borderColor: colors.link,
            paddingHorizontal: spacing.lg - 1,
        },
        boxError: {
            borderWidth: 2,
            borderColor: colors.destructive,
            paddingHorizontal: spacing.lg - 1,
        },

        // No lineHeight: iOS puts the text off center in an input that has one
        input: {
            flex: 1,
            alignSelf: 'stretch',
            fontFamily: textStyles.body.fontFamily,
            fontSize: textStyles.body.fontSize,
            color: colors.foreground,
        },
        inputDisabled: { color: colors.mutedForeground },

        // Lines the 24px icon up with the padding, inside its 44px touch target
        eye: { marginRight: -10 },

        // Helper text or error
        messageRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
        message: { ...textStyles.caption, flex: 1, color: colors.mutedForeground },
        messageError: { color: colors.destructive },
    });
