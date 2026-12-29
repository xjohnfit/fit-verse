export type Gender = 'male' | 'female' | 'other';

export type SignUpForm = {
    name: string;
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    gender: Gender | undefined;
    agreesToTerms: boolean;
};

export type SignUpErrors = Partial<Record<keyof SignUpForm, string>>;

const validateName = (name: string) => {
    if (!name) return 'Enter your name';
    if (name.length < 2) return 'Use at least 2 characters';
};

const validateUsername = (username: string) => {
    if (!username) return 'Choose a username';
    if (username.length < 3) return 'Use at least 3 characters';
    if (username.length > 20) return 'Use 20 characters or fewer';
    if (!/^[\w.-]+$/.test(username)) {
        return 'Use only letters, numbers, dots, dashes or underscores';
    }
    if (/^\d+$/.test(username)) return 'Use at least one letter';
};

const validateEmail = (email: string) => {
    if (!email) return 'Enter your email';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Enter a valid email';
};

const validatePassword = (password: string) => {
    if (!password) return 'Choose a password';
    if (password.length < 8) return 'Use at least 8 characters';
};

const validateConfirmPassword = (confirmPassword: string, password: string) => {
    if (!confirmPassword) return 'Type your password again';
    if (confirmPassword !== password) return "Passwords don't match";
};

// The message for each wrong field: an empty object means the form is ready to send
export const validateSignUp = (form: SignUpForm): SignUpErrors => {
    const messages: SignUpErrors = {
        name: validateName(form.name.trim()),
        username: validateUsername(form.username.trim()),
        email: validateEmail(form.email.trim()),
        password: validatePassword(form.password),
        confirmPassword: validateConfirmPassword(form.confirmPassword, form.password),
        gender: form.gender ? undefined : 'Choose one',
        agreesToTerms: form.agreesToTerms ? undefined : 'Agree to the terms to continue',
    };

    // Drop the fields with nothing wrong
    return Object.fromEntries(Object.entries(messages).filter(([, message]) => message));
};
