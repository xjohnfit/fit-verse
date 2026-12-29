import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { radius, spacing, textStyles } from '@/lib/theme';

type SegmentedControlProps<Value extends string> = {
    options: { value: Value; label: string }[];
    value: Value;
    onChange: (value: Value) => void;
};

export default function SegmentedControl<Value extends string>({
    options,
    value,
    onChange,
}: SegmentedControlProps<Value>) {
    const { colors } = useTheme();

    return (
        <View style={[styles.track, { backgroundColor: colors.muted }]}>
            {options.map((option) => {
                const isSelected = option.value === value;

                return (
                    <Pressable
                        key={option.value}
                        onPress={() => onChange(option.value)}
                        // The track's padding counts as part of the 44px touch target
                        hitSlop={{ top: spacing.xs, bottom: spacing.xs }}
                        accessibilityRole="button"
                        accessibilityState={{ selected: isSelected }}
                        style={[styles.segment, isSelected && { backgroundColor: colors.primary }]}
                    >
                        <Text
                            numberOfLines={1}
                            style={[
                                textStyles.smallStrong,
                                {
                                    color: isSelected
                                        ? colors.primaryForeground
                                        : colors.mutedForeground,
                                },
                            ]}
                        >
                            {option.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    track: {
        flexDirection: 'row',
        minHeight: 44,
        padding: spacing.xs,
        borderRadius: radius.md,
    },
    segment: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.sm,
    },
});
