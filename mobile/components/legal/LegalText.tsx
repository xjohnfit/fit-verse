import { useMemo, type ReactNode } from 'react';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { spacing, textStyles, type ThemeColors } from '@/lib/theme';

function useStyles() {
    const { colors } = useTheme();
    return useMemo(() => createStyles(colors), [colors]);
}

// One numbered part of the document
export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
    const styles = useStyles();

    return (
        <View style={styles.section}>
            <Text accessibilityRole="header" style={styles.title}>
                {title}
            </Text>
            {children}
        </View>
    );
}

// One paragraph. "strong" is for small headings and important sentences.
export function Paragraph({ strong = false, children }: { strong?: boolean; children: ReactNode }) {
    const styles = useStyles();

    return <Text style={strong ? styles.strong : styles.body}>{children}</Text>;
}

export function BulletList({ items }: { items: string[] }) {
    const styles = useStyles();

    return (
        <View>
            {items.map((item) => (
                <View key={item} style={styles.item}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.itemText}>{item}</Text>
                </View>
            ))}
        </View>
    );
}

type LegalLinkProps = { label: string } &
    // A web page or an email address
    (
        | { url: string; onPress?: never }
        // A screen in the app
        | { onPress: () => void; url?: never }
    );

export function LegalLink({ label, url, onPress }: LegalLinkProps) {
    const styles = useStyles();

    return (
        <Pressable
            onPress={onPress ?? (() => Linking.openURL(url))}
            accessibilityRole="link"
            style={styles.link}
        >
            <Text style={styles.linkText}>{label}</Text>
        </Pressable>
    );
}

const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        section: { gap: spacing.sm },
        title: { ...textStyles.h3, color: colors.foreground },
        body: { ...textStyles.body, color: colors.foreground },
        strong: { ...textStyles.bodyStrong, color: colors.foreground },

        // Bullet list
        item: { flexDirection: 'row' },
        bullet: {
            ...textStyles.body,
            width: spacing.xl,
            textAlign: 'center',
            color: colors.foreground,
        },
        itemText: { ...textStyles.body, flex: 1, color: colors.foreground },

        // Link: 44px is the smallest comfortable touch target
        link: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
        linkText: { ...textStyles.bodyStrong, color: colors.link },
    });
