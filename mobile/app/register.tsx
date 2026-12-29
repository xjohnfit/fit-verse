import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Toast from 'react-native-toast-message';
import AuthScreen from '@/components/auth/AuthScreen';
import Button from '@/components/ui/Button';
import Checkbox from '@/components/ui/Checkbox';
import ChoiceField from '@/components/ui/ChoiceField';
import FieldError from '@/components/ui/FieldError';
import TextField from '@/components/ui/TextField';
import { useAppDispatch } from '@/hooks/useRedux';
import { useTheme } from '@/hooks/useTheme';
import { getPasswordStrength } from '@/lib/getPasswordStrength';
import { spacing, textStyles, type ThemeColors } from '@/lib/theme';
import {
    validateSignUp,
    type Gender,
    type SignUpErrors,
    type SignUpForm,
} from '@/lib/validateSignUp';
import { apiSlice } from '@/slices/apiSlice';
import { setCredentials } from '@/slices/authSlice';
import { useRegisterMutation } from '@/slices/usersApiSlice';

const EMPTY_FORM: SignUpForm = {
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    gender: undefined,
    agreesToTerms: false,
};

const GENDERS: { value: Gender; label: string }[] = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
];

// The API's messages for a value someone else already uses
const TAKEN_ERRORS: Record<string, SignUpErrors> = {
    'Username already in use': { username: 'That username is taken' },
    'User already exists': { email: 'That email already has an account' },
};

export default function RegisterScreen() {
    const [form, setForm] = useState(EMPTY_FORM);

    // Errors: hidden until the first try, then they update while typing
    const [hasTried, setHasTried] = useState(false);
    const [takenErrors, setTakenErrors] = useState<SignUpErrors>({});
    const formErrors = validateSignUp(form);
    const errors: SignUpErrors = hasTried ? { ...takenErrors, ...formErrors } : {};

    const router = useRouter();
    const dispatch = useAppDispatch();
    const { colors } = useTheme();
    const styles = useMemo(() => createStyles(colors), [colors]);
    const [register, { isLoading }] = useRegisterMutation();

    // Changes one field, and forgets that its old value was taken
    const update = <Field extends keyof SignUpForm>(field: Field, value: SignUpForm[Field]) => {
        setForm((current) => ({ ...current, [field]: value }));
        setTakenErrors((current) => ({ ...current, [field]: undefined }));
    };

    const handleSubmit = async () => {
        setHasTried(true);

        // The wrong field may be scrolled out of view, so say it here too
        if (Object.keys(formErrors).length > 0) {
            Toast.show({ type: 'error', text1: 'Check the fields marked in red' });
            return;
        }

        try {
            const user = await register({
                name: form.name.trim(),
                username: form.username.trim(),
                email: form.email.trim(),
                password: form.password,
                gender: form.gender,
            }).unwrap();

            // Forget anything loaded for a previous user
            dispatch(apiSlice.util.resetApiState());
            dispatch(setCredentials(user));
            router.replace('/(tabs)/dashboard');
        } catch (error) {
            const message = (error as { data?: { message?: string } }).data?.message ?? '';
            const taken = TAKEN_ERRORS[message];

            if (taken) {
                setTakenErrors(taken);
                Toast.show({ type: 'error', text1: 'Check the fields marked in red' });
            } else {
                Toast.show({
                    type: 'error',
                    text1: "Couldn't create your account",
                    text2: 'Check your connection and try again.',
                });
            }
        }
    };

    return (
        <AuthScreen
            title="Create account"
            switchText="Already have an account?"
            switchLabel="Sign in"
            // Replace, so going back from there returns to the welcome screen
            onSwitch={() => router.replace('/login')}
        >
            {/* Name and username */}
            <TextField
                label="Full name"
                value={form.name}
                onChangeText={(value) => update('name', value)}
                error={errors.name}
                disabled={isLoading}
                placeholder="Your name"
                autoCapitalize="words"
                autoComplete="name"
            />
            <TextField
                label="Username"
                value={form.username}
                onChangeText={(value) => update('username', value)}
                helper="3 to 20 letters, numbers, dots, dashes or underscores"
                error={errors.username}
                disabled={isLoading}
                placeholder="Choose a username"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="off"
            />

            {/* Email: iOS saves it with the password, because it's what people sign in with */}
            <TextField
                label="Email"
                value={form.email}
                onChangeText={(value) => update('email', value)}
                error={errors.email}
                disabled={isLoading}
                placeholder="you@example.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                textContentType="username"
            />

            {/* Password */}
            <TextField
                label="Password"
                value={form.password}
                onChangeText={(value) => update('password', value)}
                helper={
                    form.password
                        ? `Password strength: ${getPasswordStrength(form.password)}`
                        : undefined
                }
                error={errors.password}
                disabled={isLoading}
                placeholder="At least 8 characters"
                secureTextEntry
                autoComplete="new-password"
            />
            <TextField
                label="Confirm password"
                value={form.confirmPassword}
                onChangeText={(value) => update('confirmPassword', value)}
                error={errors.confirmPassword}
                disabled={isLoading}
                placeholder="Type it again"
                secureTextEntry
                autoComplete="new-password"
            />

            {/* Gender */}
            <ChoiceField
                label="Gender"
                options={GENDERS}
                value={form.gender}
                onChange={(value) => update('gender', value)}
                error={errors.gender}
                disabled={isLoading}
            />

            {/* Terms: the links are outside the checkbox, so screen readers can reach them */}
            <View>
                <View style={styles.terms}>
                    <Checkbox
                        label="I agree to the Terms of Service and EULA"
                        hideLabel
                        checked={form.agreesToTerms}
                        onChange={(value) => update('agreesToTerms', value)}
                        disabled={isLoading}
                    />
                    <Text style={styles.termsText}>
                        I agree to the{' '}
                        <Text
                            accessibilityRole="link"
                            onPress={() => router.push('/TermsOfService')}
                            style={styles.link}
                        >
                            Terms of Service
                        </Text>{' '}
                        and{' '}
                        <Text
                            accessibilityRole="link"
                            onPress={() => router.push('/EULA')}
                            style={styles.link}
                        >
                            EULA
                        </Text>
                    </Text>
                </View>
                {!!errors.agreesToTerms && <FieldError message={errors.agreesToTerms} />}
            </View>

            {/* Privacy policy */}
            <Text style={styles.privacy}>
                Read how we use your data in our{' '}
                <Text
                    accessibilityRole="link"
                    onPress={() => router.push('/privacyPolicy')}
                    style={styles.link}
                >
                    Privacy Policy
                </Text>
                .
            </Text>

            <Button
                label={isLoading ? 'Creating account…' : 'Create account'}
                onPress={handleSubmit}
                loading={isLoading}
            />
        </AuthScreen>
    );
}

const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        terms: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
        termsText: { ...textStyles.small, flex: 1, color: colors.foreground },
        privacy: { ...textStyles.small, color: colors.mutedForeground },
        link: { color: colors.link, textDecorationLine: 'underline' },
    });
