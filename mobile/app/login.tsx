import { useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, View, type TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import Toast from 'react-native-toast-message';
import AuthScreen from '@/components/auth/AuthScreen';
import Button from '@/components/ui/Button';
import Checkbox from '@/components/ui/Checkbox';
import TextField from '@/components/ui/TextField';
import { useAppDispatch } from '@/hooks/useRedux';
import { useTheme } from '@/hooks/useTheme';
import { spacing, textStyles, type ThemeColors } from '@/lib/theme';
import { apiSlice } from '@/slices/apiSlice';
import { setCredentials } from '@/slices/authSlice';
import { useLoginMutation } from '@/slices/usersApiSlice';

export default function LoginScreen() {
    // Form
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
    const [isRejected, setIsRejected] = useState(false);
    const passwordRef = useRef<TextInput>(null);

    // Does nothing yet: it comes with password reset (Phase 11)
    const [rememberMe, setRememberMe] = useState(true);

    const router = useRouter();
    const dispatch = useAppDispatch();
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);
    const [login, { isLoading }] = useLoginMutation();

    // Typing in either field clears the old errors
    const clearErrors = () => {
        setErrors({});
        setIsRejected(false);
    };

    const handleSubmit = async () => {
        // The keyboard's "go" key also gets here, and it can't be disabled
        if (isLoading) return;

        // Both fields are required
        const newErrors = {
            email: email.trim() ? undefined : 'Enter your email',
            password: password ? undefined : 'Enter your password',
        };
        setErrors(newErrors);
        setIsRejected(false);
        if (newErrors.email || newErrors.password) return;

        try {
            // Autofill often adds a space after the email
            const user = await login({ email: email.trim(), password }).unwrap();

            // Forget anything loaded for a previous user
            dispatch(apiSlice.util.resetApiState());
            dispatch(setCredentials(user));
            router.replace('/(tabs)/dashboard');
        } catch (error) {
            // 400 is a wrong email or password, anything else isn't the user's fault
            if ((error as { status?: unknown }).status === 400) {
                setIsRejected(true);
            } else {
                Toast.show({
                    type: 'error',
                    text1: "Couldn't sign in",
                    text2: 'Check your connection and try again.',
                });
            }
        }
    };

    return (
        <AuthScreen
            title="Sign in"
            switchText="New to FitVerse?"
            switchLabel="Create account"
            // Replace, so going back from there returns to the welcome screen
            onSwitch={() => router.replace('/register')}
        >
            <Text style={styles.intro}>Sign in to continue your fitness journey.</Text>

            {/* Email */}
            <TextField
                label="Email"
                value={email}
                onChangeText={(value) => {
                    setEmail(value);
                    clearErrors();
                }}
                error={errors.email}
                invalid={isRejected}
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="username"
                returnKeyType="next"
                submitBehavior="submit"
                disabled={isLoading}
                onSubmitEditing={() => passwordRef.current?.focus()}
            />

            {/* Password */}
            <TextField
                ref={passwordRef}
                label="Password"
                value={password}
                onChangeText={(value) => {
                    setPassword(value);
                    clearErrors();
                }}
                error={isRejected ? 'Wrong email or password. Try again.' : errors.password}
                secureTextEntry
                autoComplete="current-password"
                returnKeyType="go"
                onSubmitEditing={handleSubmit}
                disabled={isLoading}
            />

            {/* Remember me and forgot password */}
            <View style={styles.options}>
                <Checkbox label="Remember me" checked={rememberMe} onChange={setRememberMe} />
                {/* Plain text until password reset exists (Phase 11) */}
                <Text style={styles.forgot}>Forgot password?</Text>
            </View>

            <Button
                label={isLoading ? 'Signing in…' : 'Sign in'}
                onPress={handleSubmit}
                loading={isLoading}
            />
        </AuthScreen>
    );
}

const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        intro: { ...textStyles.body, color: colors.mutedForeground },
        options: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            columnGap: spacing.lg,
        },
        forgot: { ...textStyles.smallStrong, color: colors.link },
    });
