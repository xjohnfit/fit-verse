import { defineConfig } from 'vitest/config';

export default defineConfig({
    test: {
        include: ['__tests__/**/*.test.ts'],

        // Runs once: starts and stops the in-memory MongoDB
        globalSetup: ['./__tests__/setup/globalSetup.mts'],
        // Runs before every test file: mocks, connect, clear, disconnect
        setupFiles: ['./__tests__/setup/setupTests.ts'],

        // Fake values, so tests need no .env file
        env: { JWT_SECRET: 'test-only-secret' },

        restoreMocks: true,

        coverage: {
            provider: 'v8',
            include: ['**/*.ts'],
            exclude: ['__tests__/**', 'dist/**', 'scripts/**', 'index.ts'],
            reporter: ['text', 'html'],
        },
    },
});
