# Testing and lint

- Run one backend test file with `npx vitest run __tests__/auth.test.ts`, or one test with `npx vitest run -t "<test name>"`. `npm run test:watch` reruns on save, and `npm run test:coverage` reports coverage.
- **Backend tests** import `app` from `app.ts` and send requests with supertest. They need no Docker and no `.env` file.
  - `vitest.config.mts` sets the fake env values. `__tests__/setup/globalSetup.mts` starts one in-memory MongoDB per run, and `setupTests.ts` gives each test file its own database and empties every collection after each test.
  - `setupTests.ts` also mocks Cloudinary and Expo push, and makes `fetch` throw, so a test of FatSecret code must mock `fetch` itself.
  - `createLoggedInUser()` (`__tests__/helpers/`) returns a user and their login cookie.
  - Use `mongodb-memory-server-core`, not `mongodb-memory-server`, whose postinstall tries to download MongoDB on every install, including in the Alpine images. Vitest stays on 4 until Node 20 is gone (#28), because Vitest 5 needs Node 22+.
- Lint is not a clean baseline: the web app has about 150 problems (mostly `no-explicit-any`) and mobile about 85. CI doesn't run lint yet. It typechecks all three apps and runs the backend tests.
