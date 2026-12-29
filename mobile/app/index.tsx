import { useMemo } from 'react';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from '@/components/ui/Button';
import LogoMark from '@/components/ui/LogoMark';
import { useAppSelector } from '@/hooks/useRedux';
import { useTheme } from '@/hooks/useTheme';
import { spacing, textStyles, type ThemeColors } from '@/lib/theme';

// Height of everything under the logo: the headline, the buttons and their gaps
const CONTENT_HEIGHT = 348;

export default function WelcomeScreen() {
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { width, height } = useWindowDimensions();
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);

    // Someone already signed in skips this screen
    if (isAuthenticated) {
        return <Redirect href="/(tabs)/dashboard" />;
    }

    // Wider than the screen on purpose, but it shrinks on a short phone
    const logoSize = Math.min(width * 1.2, height - insets.bottom - CONTENT_HEIGHT);

    return (
        <View style={[styles.screen, { paddingBottom: insets.bottom + spacing.lg }]}>
            {/* Logo, cut off by the edges of the screen */}
            <View style={styles.logo}>
                <LogoMark size={logoSize} />
            </View>

            {/* Headline */}
            <View style={styles.headline}>
                <Text style={styles.name}>FITVERSE</Text>
                <Text
                    accessibilityRole="header"
                    adjustsFontSizeToFit
                    numberOfLines={2}
                    style={styles.slogan}
                >
                    YOUR FITNESS.{'\n'}YOUR UNIVERSE.
                </Text>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
                <Button label="Create account" onPress={() => router.push('/register')} />
                <Button label="Sign in" variant="secondary" onPress={() => router.push('/login')} />
            </View>
        </View>
    );
}

const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        screen: {
            flex: 1,
            justifyContent: 'flex-end',
            gap: spacing.xxl,
            paddingHorizontal: spacing.lg,
            overflow: 'hidden',
            backgroundColor: colors.background,
        },
        logo: { position: 'absolute', top: 10, left: -spacing.xl },
        headline: { gap: spacing.sm },
        name: { ...textStyles.h2, color: colors.link },
        slogan: { ...textStyles.display, color: colors.foreground },
        actions: { gap: spacing.md },
    });
