import { getPasswordStrength } from '@/lib/getPasswordStrength';
import { validateSignUp, type SignUpForm } from '@/lib/validateSignUp';

const validForm: SignUpForm = {
    name: 'Maya Santos',
    username: 'maya.lifts',
    email: 'maya@example.com',
    password: 'secret123',
    confirmPassword: 'secret123',
    gender: 'female',
    agreesToTerms: true,
};

describe('validateSignUp', () => {
    it('accepts a complete form, with spaces around the text', () => {
        const form = { ...validForm, username: 'maya.lifts ', email: ' maya@example.com' };

        expect(validateSignUp(form)).toEqual({});
    });

    it.each<[Partial<SignUpForm>, string]>([
        [{ name: 'M' }, 'Use at least 2 characters'],
        [{ username: 'ma' }, 'Use at least 3 characters'],
        [{ username: 'a'.repeat(21) }, 'Use 20 characters or fewer'],
        [{ username: 'maya lifts' }, 'Use only letters, numbers, dots, dashes or underscores'],
        [{ username: '12345' }, 'Use at least one letter'],
        [{ email: 'maya@example' }, 'Enter a valid email'],
        [{ gender: undefined }, 'Choose one'],
        [{ agreesToTerms: false }, 'Agree to the terms to continue'],
    ])('refuses %j', (change, message) => {
        const [field] = Object.keys(change);

        expect(validateSignUp({ ...validForm, ...change })).toEqual({ [field]: message });
    });

    it('marks only the second password when they differ', () => {
        expect(validateSignUp({ ...validForm, confirmPassword: 'secret124' })).toEqual({
            confirmPassword: "Passwords don't match",
        });
    });
});

describe('getPasswordStrength', () => {
    it.each([
        ['secret', 'Weak'],
        ['secret123', 'Fair'],
        ['Secret123', 'Good'],
        // Any symbol counts, not only the few the old check knew
        ['Secret123#', 'Strong'],
    ])('rates %s as %s', (password, strength) => {
        expect(getPasswordStrength(password)).toBe(strength);
    });
});
