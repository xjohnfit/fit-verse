// One point for each rule the password meets
const RULES = [/.{8,}/, /[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z\d\s]/];

export const getPasswordStrength = (password: string) => {
    const points = RULES.filter((rule) => rule.test(password)).length;

    if (points <= 2) return 'Weak';
    if (points === 3) return 'Fair';
    if (points === 4) return 'Good';
    return 'Strong';
};
