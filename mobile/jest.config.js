const expoPreset = require('jest-expo/jest-preset');

// These packages ship modern JavaScript that Jest must convert first
const modernPackages = 'react-redux|@reduxjs/toolkit|immer|lucide-react-native';

module.exports = {
    preset: 'jest-expo',
    // Runs before every test file
    setupFilesAfterEnv: ['<rootDir>/test-utils/setupTests.ts'],
    // The first test in a file also loads React Native, which takes over 5 seconds in CI
    testTimeout: 30_000,
    // Timers and animations run on a fake clock, so none is left running after a test
    fakeTimers: { enableGlobally: true },
    // The same @/ alias as tsconfig.json
    moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' },
    // Lucide's icons are .mjs files, which Expo's preset doesn't convert
    transform: { ...expoPreset.transform, '\\.mjs$': expoPreset.transform['\\.[jt]sx?$'] },
    // Expo's own list of packages to convert, plus the ones above
    transformIgnorePatterns: expoPreset.transformIgnorePatterns.map((pattern) =>
        pattern.replace('(?!', `(?!${modernPackages}|`),
    ),
};
