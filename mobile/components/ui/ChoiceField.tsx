import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FieldError from '@/components/ui/FieldError';
import { useTheme } from '@/hooks/useTheme';
import { radius, spacing, textStyles, type ThemeColors } from '@/lib/theme';

type ChoiceFieldProps<Value extends string> = {
    label: string;
    options: { value: Value; label: string }[];
    // undefined until the user picks one
    value: Value | undefined;
    onChange: (value: Value) => void;
    error?: string;
    disabled?: boolean;
};

export default function ChoiceField<Value extends string>({
    label,
    options,
    value,
    onChange,
    error,
    disabled = false,
}: ChoiceFieldProps<Value>) {
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>

            {/* Choices */}
            <View accessibilityRole="radiogroup" accessibilityLabel={label} style={styles.choices}>
                {options.map((option) => {
                    const isSelected = option.value === value;

                    return (
                        <Pressable
                            key={option.value}
                            onPress={() => onChange(option.value)}
                            disabled={disabled}
                            accessibilityRole="radio"
                            accessibilityState={{ checked: isSelected }}
                            style={[styles.chip, isSelected && styles.chipSelected]}
                        >
                            <Text
                                style={[styles.chipLabel, isSelected && styles.chipLabelSelected]}
                            >
                                {option.label}
                            </Text>
                        </Pressable>
                    );
                })}
            </View>

            {!!error && <FieldError message={error} />}
        </View>
    );
}

const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        container: { gap: spacing.sm },
        label: { ...textStyles.smallStrong, color: colors.foreground },

        // Choices: the same width each
        choices: { flexDirection: 'row', gap: spacing.sm },
        chip: {
            flex: 1,
            minHeight: 48,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: radius.md,
            backgroundColor: colors.muted,
        },
        chipSelected: { borderColor: colors.primary, backgroundColor: colors.primary },
        chipLabel: { ...textStyles.smallStrong, color: colors.foreground },
        chipLabelSelected: { color: colors.primaryForeground },
    });
