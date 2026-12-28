# Testing and lint

- Run one backend test file with `npx vitest run __tests__/auth.test.ts`, or one test with `npx vitest run -t "<test name>"`. `npm run test:watch` reruns on save, and `npm run test:coverage` reports coverage.
- **Backend tests** import `app` from `app.ts` and send requests with supertest. They need no Docker and no `.env` file.
  - `vitest.config.mts` sets the fake env values. `__tests__/setup/globalSetup.mts` starts one in-memory MongoDB per run, and `setupTests.ts` gives each test file its own database and empties every collection after each test.
  - `setupTests.ts` also mocks Cloudinary and Expo push, and makes `fetch` throw, so a test of FatSecret code must mock `fetch` itself.
  - `createLoggedInUser()` (`__tests__/helpers/`) returns a user and their login cookie.
  - Use `mongodb-memory-server-core`, not `mongodb-memory-server`, whose postinstall tries to download MongoDB on every install, including in the Alpine images. Vitest stays on 4 until Node 20 is gone (#28), because Vitest 5 needs Node 22+.
- **Mobile tests** run on Jest (`npm test` in `mobile/`, `npm run test:watch` to rerun on save, `npx jest login` for one file). Jest and not Vitest, because `jest-expo` is the setup Expo supports. They need no simulator, backend or `.env` file.
  - Tests go in `mobile/__tests__/`, never in `app/`, where Expo Router turns every file into a screen. Helpers go in `mobile/test-utils/`.
  - `renderWithStore(<Screen />, signedIn)` renders a screen with its own Redux store. Leave out `signedIn` for a signed-out user. It returns the store, and it must be awaited, like `userEvent`.
  - `mockApi({ 'POST /auth/login': { body } })` answers `fetch` and returns the list of requests sent. A route that isn't listed fails, and without `mockApi` every `fetch` throws, so no test reaches a real API. Copy the status and message from the backend controller instead of guessing them.
  - Each test file mocks `expo-router`, plus any native module its screen uses (`expo-notifications`).
  - Find elements by their text, or by role and label (`getByRole('button', { name: 'Send message' })`), so a restyle doesn't break the test. An icon-only button needs `accessibilityRole` and `accessibilityLabel`, which screen readers need too.
  - Timers are fake in every test (`jest.config.js`). With real ones, button animations keep running after the test ends.
  - `test-renderer` is pinned to 1.1.0, the version for React 19.1. Change it together with React, in the Expo upgrade.
  - `"types": ["jest"]` in `tsconfig.json` is for the editor: VS Code's TypeScript 6 doesn't load `@types` packages by itself.
- Lint is not a clean baseline: the web app has about 150 problems (mostly `no-explicit-any`) and mobile about 85. CI doesn't run lint yet. It typechecks all three apps and runs the backend and mobile tests.
