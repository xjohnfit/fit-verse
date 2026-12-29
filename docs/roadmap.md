# FitVerse roadmap

The plan for FitVerse: what gets built, in what order and why. Last updated 2026-12-28.

FitVerse was built in 2025 and works, but it has few tests, a lot of repeated code and packages that are years behind. This plan brings it up to a professional standard first, then launches it to real users.

## How this file works

- **This file holds the plan and the reasons, not progress.** The rest lives elsewhere:
  - each step's status, priority, size and estimate are on the private FitVerse roadmap board (created in step 0.3)
  - how a step was built and tested is in its pull request
  - what shipped is in the closed issues and in GitHub Releases
  - how the code works is in [`CLAUDE.md`](../CLAUDE.md), [`docs/claude/`](claude/) and [`README.md`](../README.md)
- **Where work resumes is on the board:** In progress first, then the top of Ready.
- **There are no dates.** Work happens when there's time for it, so the board is a ranked queue. Ready holds only the next 3 to 5 tickets.
- **Phase numbers and step ids are permanent.** Issues name their step as `<phase>.<step>` (`0.6`), or `C.` for the small items. A new phase takes the next free number, and the **Work order** line sets the order.
- **When a feature is approved,** it's added here first, as a phase or a step, and gets an issue.
- **Issues are written close to when they're needed:** Phases 0 to 3 at the start, and each later phase's when the one before it is nearly done.
- **When a phase starts or ships,** its row in the table changes. When it ships, anything its section says about how the code works moves into `docs/claude/`, and the section is deleted.
- **This repo is public, so security work is only named here.** Its details stay on the private board until the fix is live.

## Status at a glance

| # | Phase | What it delivers | Status |
| --- | --- | --- | --- |
| 0 | [Team setup and code review](#phase-0-team-setup-and-code-review) | Board, CI, manual deploys, a test harness, a full read of all three apps | In progress |
| 1 | [Hardening, part 1](#phase-1-hardening-part-1) | Package updates and access-control work on existing endpoints | Planned |
| 2 | [Backend foundation](#phase-2-backend-foundation) | `src/` layout, validated env, structured logs, lint, latest packages | Planned |
| 3 | [Hardening, part 2](#phase-3-hardening-part-2) | Request validation, rate limits, security headers, error monitoring | Planned |
| 4 | [Field-name migration](#phase-4-field-name-migration) | One naming rule for every reference field | Planned |
| 5 | [Data bugs](#phase-5-data-bugs) | Known bugs fixed, each with a test | Planned |
| 6 | [Split the big controllers](#phase-6-split-the-big-controllers) | Services, and one error handler | Planned |
| 7 | [Performance](#phase-7-performance) | Indexes, faster queries, pagination | Planned |
| 8 | [Volt brand in Figma](#phase-8-volt-brand-in-figma) | New logo, colors, type and every mobile screen, then web | In progress |
| 9 | [Web restructure and redesign](#phase-9-web-restructure-and-redesign) | Tests, latest packages, feature folders, the Volt look | Planned |
| 10 | [Mobile restructure and redesign](#phase-10-mobile-restructure-and-redesign) | The same for mobile, plus the Expo upgrade | In progress |
| 11 | [Launch readiness](#phase-11-launch-readiness) | Password reset, refresh tokens, end-to-end tests, App Store release | Planned |

**Work order:** 8 (mobile screens) → 10, the redesign → 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 (web screens) → 9 → 10, the rest → 11. Phase 1 can run alongside the redesign, because it's mostly backend work.

**Why this order:**

- **The mobile redesign comes first** (decided 2026-12-28). It's the part the owner most wants to build, and it uses only what the API already returns. The cost is that some mobile files change again later, for the field-name migration and the move to feature folders.
- **After that, the backend comes before the web app and the rest of mobile.** Both depend on the API, so settling it first avoids building things twice.
- **The test harness comes before any fix.** Every bug fix starts with a test that reproduces it.
- **The field-name migration comes before the data bugs,** so the fixes, the services and the indexes are written once, against the final names.
- **Portfolio first, then launch.** The engineering work comes first, and real users are invited at the end.

## Phase 0: Team setup and code review

| Step | Work |
| --- | --- |
| 0.1 | This roadmap |
| 0.2 | Repo settings: squash merge only, delete the branch on merge, labels, one milestone per phase with no due date |
| 0.3 | The private project board: Backlog, Ready, In progress, In review, Done, with Priority, Size and Estimate |
| 0.4 | Pull request template, and issue templates for a feature and a bug |
| 0.5 | Split CI from deploy: `ci.yml` runs on every PR and push (typecheck, backend tests, Trivy), and `deploy.yml` runs only by hand and calls CI first. Pin every third-party action to a commit SHA (`trivy-action` now follows `@master`). Every production deploy gets a GitHub release with a version tag. |
| 0.6 | Protect `main`: PR required, CI must pass. This comes after 0.5, because the check has to exist. |
| 0.7 | Backend test harness: an `app` that can be imported without starting the server, then vitest, supertest and mongodb-memory-server. The health test moves over. |
| 0.8 | Trim the docs: shorten `README.md`, move the details in `CLAUDE.md` to `docs/claude/`, and fix or remove `CONTRIBUTING.md` |
| 0.9 | Full code review of all three apps, in 8 tickets (0.9a to 0.9h): an automated scan, six feature areas, then ranking the findings |

### The code review (0.9)

Every source file gets read, one feature at a time across web and mobile, because the same bug often exists in both copies. It covers:

- **Bugs:** wrong logic, missing error and loading states, double submits, stale data after a save, time zones, unit conversion, socket and timer cleanup
- **Security**
- **Optimization:** unneeded re-renders and `useEffect`s, repeated requests, slow queries, bundle and image size
- **Duplicates and dead code:** found with `knip` and `jscpd`, then confirmed by reading. On mobile, the [redesign](#phase-10-mobile-restructure-and-redesign) does this first.
- **Structure:** files that do several jobs, code in the wrong folder, unclear names

Each confirmed bug becomes an issue with steps to reproduce, and related cleanups share one issue. Findings go into the phase that already touches that code; only something urgent jumps the queue. The review also finalizes the [folder structure](#target-folder-structure).

A first scan on 2026-12-24 found repeated 12-line blocks covering about 2% of the backend, 5% of web and 8% of mobile, and 9 files that nothing seems to import. The biggest copies:

| Copies | Fix |
| --- | --- |
| Create and edit template screens (web and mobile) | One `TemplateForm` per app, used by both screens |
| Create and edit folder dialogs (web and mobile) | One `FolderDialog` with optional starting values |
| Register screen and profile settings (web) | Shared fields and validation |
| Privacy, terms and EULA screens | One legal-page layout, with the text as content |
| `share-template` screen and `ShareTemplateModal`; two Help and Support files (mobile) | Keep the one in use |

**Done when:**

- a PR with a deliberate type error gets a red check and can't be merged
- merging to `main` doesn't deploy, and running Deploy by hand does
- `npm test` in `backend/` passes using only an in-memory database
- every source file is covered by the review, and every finding has a ticket or a written reason to skip it

## Phase 1: Hardening, part 1

Each step is one PR with tests, deployed right after it merges.

1. **Package updates** (steps 1.1a to 1.1d) within the current major versions, in all three apps. Then make Trivy fail CI on critical and high findings that have a fix, with a written exception for any that need a later major upgrade. Add Dependabot.
2. **Access-control work on existing endpoints** (steps 1.2 to 1.6, on the private board).
3. **One API replica** (step 1.7). Each pod keeps its own list of connected sockets, so with 2 replicas a live message can miss someone connected to the other pod. One replica fixes that until there's a reason to add a Redis adapter.

## Phase 2: Backend foundation

| Step | Work |
| --- | --- |
| 2.1 | **Layout:** move everything into `backend/src/` (see [Target folder structure](#target-folder-structure)), with `app.ts` (builds the app) separate from `server.ts` (starts it). Files are named `auth.routes.ts`, `auth.controllers.ts`, `User.model.ts`. |
| 2.2 | **Tooling:** tsx instead of ts-node and nodemon; ESLint, Prettier and knip, checked in CI |
| 2.3 | **Config:** `env.ts` validates every variable with zod at startup, and nothing else reads `process.env` |
| 2.4 | **Logs:** winston for app logs and morgan for requests, replacing `console.log` |
| 2.5 | Node 26 in the Docker images and CI |
| 2.6 | Mongoose 9 |
| 2.7 | The other backend majors in [Dependency upgrades](#dependency-upgrades) |

## Phase 3: Hardening, part 2

| Step | Work |
| --- | --- |
| 3.1 to 3.3 | zod validation on request bodies, and Mongoose's `sanitizeFilter`: auth and users, then social, then workouts and nutrition |
| 3.4 | helmet, and one list of allowed origins, shared by Express and Socket.IO |
| 3.5 | `express-rate-limit`, and `trust proxy` for Traefik |
| 3.6 | A small default body limit, with a larger one only where images are uploaded |
| 3.7 | `/api/health` returns JSON, with 503 when the database is down. A separate liveness check doesn't depend on the database. |
| 3.8 | A graceful shutdown, so a deploy doesn't drop requests in flight |
| 3.9 | Sentry in the API and the web app |
| 3.10 | Container hardening: images without npm, and pods that drop all capabilities |
| 3.11 to 3.14 | The remaining access-control steps, on the private board |

## Phase 4: Field-name migration

**Why:** the owner of a document is called `userId`, `user`, `author`, `from` or `reporter`, depending on the model.

**The rule:** a field that holds another document's id ends in `Id`, and an array of ids ends in `Ids`. The owner is always `userId`. Responses keep readable names through virtual populate: `authorId` is stored, and `author` is populated from it.

| Model | Now → after |
| --- | --- |
| NutritionEntry, CustomCategory | `user` → `userId` |
| SupportTicket | `user` → `userId`, `assignedTo` → `assignedToId`, `messages[].sender` → `messages[].senderId` |
| Post | `author` → `authorId`, `likes` → `likedByIds`, `comments[].user` → `comments[].userId` |
| Notification | `from` / `to` → `senderId` / `receiverId` |
| Message | `templateData` → `templateId` |
| Report | `reporter`, `reportedUser`, `reportedPost`, `reviewedBy` → the same names + `Id` |
| User | `followers`, `following`, `blockedUsers`, `likedPosts` → `followerIds`, `followingIds`, `blockedUserIds`, `likedPostIds`; `workouts` is removed, because it repeats `Workout.userId` |
| Workout | `templateId` keeps its name; its `ref` changes from `'Template'` to `'WorkoutTemplate'` |

- **The script** is a dry run by default and writes only with `--apply`. Running it twice is harmless. It also lowercases and trims emails and usernames, and stops first if two accounts would collide.
- **The database** is set in the script to the local one. The production run is a separate, manual step, after a backup.
- **Both apps change in the same PR,** and mobile needs a new TestFlight build right after. This simple rollout works only because there are no real users yet.

## Phase 5: Data bugs

Each fix starts with a failing test. The known areas, with more to come from the code review:

- account deletion, which goes through one function that covers every collection a user owns
- images that stay in Cloudinary after their post or photo is gone
- follows and likes on a double tap
- register, support and FatSecret errors that answer 500 instead of the right status
- nutrition entries left behind when their custom category is deleted
- `GET /api/notifications` marking everything as read, which should be its own `PUT`
- `getWorkouts` stopping at 50 workouts

## Phase 6: Split the big controllers

| Now | Becomes |
| --- | --- |
| `userController.ts` | Profile, social and admin controllers |
| `authController.ts` | Auth controllers, plus an account service for deletion |
| `postController.ts` | Post controllers, plus a block service (the block filter is pasted 3 times) |
| `messageController.ts` | Message controllers, plus a messaging service for socket and push delivery |
| `fatSecretController.ts` | A FatSecret service and a thin controller |
| `healthController.ts`, `apiLandingScreen.ts` | A JSON health check, with the HTML moved out of TypeScript |

One error handler replaces the try/catch blocks in each controller, and `express-async-handler` goes away, since Express 5 does its job.

## Phase 7: Performance

- indexes for messages, nutrition entries, posts, notifications and workouts
- a database aggregation for the conversation list, which now loads every message a user has
- pagination for the feeds and notifications, as an optional query parameter so the current apps keep working

## Phase 8: Volt brand in Figma

**Why:** the current look, a neon icon with blue-to-purple gradients on a default theme, reads as generic tech rather than fitness. Volt was picked from four directions on 2026-11-19. The name stays FitVerse.

| Token | Dark | Light |
| --- | --- | --- |
| `background` | `#0D0F0E` graphite | `#F4F6F2` |
| `card` | `#161A18` | `#FFFFFF` |
| `muted` | `#1F2522` | `#E9EDE6` |
| `border` | `#262C29` | `#E1E6DE` |
| `foreground` | `#F1F4EF` | `#101410` |
| `muted-foreground` | `#8C968F` | `#5C665F` |
| `primary` | `#C6F135` volt | `#C6F135` |
| `link` | `#C6F135` | `#4A6600` olive |
| `secondary` | `#8CCBFF` ice blue | `#1E6FA8` |
| `destructive` | `#FF6467` | `#C8000A` |

- Text on lime is always dark, and lime is never text on white.
- **Fonts:** Barlow Condensed for headings and big numbers, Inter for the rest.
- **Logo:** a slanted F whose stem is the long stroke of a check mark, meaning "workout done". The check is lime on dark backgrounds and olive on light ones. A heavier version covers sizes under 24 px.

**Steps:**

The Figma file is [FitVerse Volt](https://www.figma.com/design/1mTOImnb0yS79T6RlSqHXb).

1. A brand page: the logo, colors as variables with light and dark modes, and type styles.
2. A component library and the screens: every mobile screen first, and the web screens before Phase 9.
3. The logo exported as SVG into `design/brand/` (the masters only), and every icon file for web and mobile rendered from it.

## Phase 9: Web restructure and redesign

In this order:

1. Safety-net tests for the main flows, with vitest and Testing Library.
2. The web wave of [Dependency upgrades](#dependency-upgrades).
3. Feature folders, one feature per PR.
4. Duplicates merged, and typed RTK Query endpoints.
5. shadcn components re-downloaded from the current registry, and the Aceternity ones removed.
6. Volt tokens and self-hosted fonts, then a sweep that replaces about 1,660 hard-coded gray classes with tokens, one feature at a time.
7. Chat fixes: list every conversation, not only people you follow, and connect the socket in one place.
8. Buttons that disable while their request is running.
9. An accessibility pass: `eslint-plugin-jsx-a11y`, keyboard use, and a test that every text and background pair meets WCAG AA contrast.
10. Prettier added and every ESLint error fixed, both checked in CI. This comes right after step 1, before the files are rewritten.
11. The web terms and privacy policy get the same text as the mobile ones, which were rewritten on 2026-12-29. This goes in the redesign of those pages.

**Redux and RTK Query stay.** Moving to React Router framework mode would replace RTK Query on the web, but mobile would still need it, and most of the app is behind login, where server rendering helps little. It gets another look once this phase ships.

## Phase 10: Mobile restructure and redesign

**The redesign comes first:** steps 10.1, 10.6, 10.4 and 10.5, in that order, plus the duplicates part of 10.3. The Expo upgrade (10.2) and the feature folders (the rest of 10.3) wait until after Phase 9.

1. Safety-net tests for the main flows.
2. The Expo upgrade, one SDK at a time, then a new development build.
3. Feature folders, and duplicates merged.
4. `lib/theme.ts` with the Volt tokens and fonts, shared components, then every screen rebuilt from Figma, one area at a time. This replaces about 2,500 hard-coded hex values. Home becomes a feed under a small Today card: today, posts only show on Profile.
5. The new icon and splash screen, then a TestFlight release.
6. Prettier added and every ESLint error fixed, both checked in CI. This comes right after 10.1, so the redesign PRs show only the redesign.

**Clean up while redesigning.** Every redesign ticket also reads the files it touches in full and handles what it finds, so no screen is opened twice:

- **Bugs:** a small bug in the mobile code is fixed in the same PR, in its own commit, starting with a test that reproduces it. A bug in the API, or one that takes more than about an hour, gets its own ticket. A security problem goes on the private board.
- **Unused code:** files, exports, styles and packages that nothing uses are deleted, after a search confirms it.
- **Duplicates:** copies inside the area are merged before restyling, so each piece is restyled once. A copy shared with another area goes in the ticket that comes first.
- **Check:** `knip` and `jscpd` run on the mobile app before and after, and the PR lists what's left and why.

This covers the mobile part of the code review (0.9) for those files, so the review tickets then read only the backend, the web app and the mobile code the redesign didn't touch. A scan on 2026-12-28 found 8 unused files, 10 packages that nothing seems to import, and about 1,600 duplicated lines (5.6%).

## Phase 11: Launch readiness

- password reset by email (Resend)
- short-lived access tokens with hashed, revocable refresh tokens, in both apps
- end-to-end tests with Playwright
- the privacy policy, terms and EULA checked against what the apps really do with data
- analytics (GA4) on the web, loaded only in production
- App Store listing and release, only after account deletion (Phase 5) is finished and live
- a last security pass before real users are invited

## Target folder structure

The two apps are organized by feature: everything about workouts lives together, instead of being spread over `components/`, `slices/`, `styles/` and `types/`.

```text
backend/src/
├── app.ts · server.ts
├── config/               env, db, logger, cors
├── routes/ → controllers/ → services/ → models/
└── middleware/ · socket/ · utils/ · types/

frontend/src/
├── app/                  main, router, store, root layout
├── features/<feature>/   api.ts · components/ · hooks/ · screens/ · types.ts
├── components/           shared only: ui/ (shadcn), layout/, brand/
└── lib/                  env, base API, helpers

mobile/
├── app/                  Expo Router files, thin: each renders a feature screen
├── features/<feature>/   the same shape as web, with each style next to its component
├── components/           shared only
└── lib/                  theme, API config, helpers
```

- **Features:** auth, dashboard, posts, workout, nutrition, messages, profile, settings, support, and admin (web only). Both apps use the same names, so an API change is easy to mirror.
- **Moving code:** a test comes first, a PR that moves files changes no behavior, and each PR moves one feature.
- **To decide after the code review:** a shared package for types, zod schemas and helpers such as weight conversion, which are copied between the apps today. The likely answer is yes, at the start of Phase 9. It changes the Docker builds and the Expo setup.

## Dependency upgrades

The goal is the newest stable version that the rest of the toolchain supports. Major upgrades wait for tests, so they come in waves:

| When | What |
| --- | --- |
| Phase 1 | Minor and patch updates in all three apps |
| Phase 2 (backend) | Node 26 LTS in Docker and CI, Mongoose 9, dotenv 18, expo-server-sdk 8, faker 10. `ts-node`, `nodemon` and `concurrently` are removed instead, `jest` is already gone after step 0.7, and `express-async-handler` goes in Phase 6. |
| Phase 9 (web, after its tests) | Vite 8, React Router 8, ESLint 10, recharts 3, motion 15, lucide-react 1, Node 26 |
| Phase 10 (mobile, after its tests) | Expo SDK 54 to the latest, one SDK at a time (58 on 2026-12-24) |

- **One major per PR,** or one group that has to move together. Read the migration guide, run the tests, and check the app by hand.
- **TypeScript stops at 6.0 for now.** 7.1 is out, but typescript-eslint supports only versions below 6.1.
- **Expo decides mobile's React and React Native versions.** Install with `npx expo install`, never `npm install <package>@latest`.
- **Staying current:** Dependabot opens one grouped PR per app each week for minor and patch updates. Majors become issues. Packages managed by Expo are left out, since they move with the SDK.
- **A wave is done when** `npm outdated` lists only packages held back for a written reason, and the tests, typecheck and builds pass.

## Small items (C)

Tasks too small for a step, done whenever they fit.

None open right now. The next one is C.2.

## Later

Approved as ideas, not planned yet: a Redis adapter so Socket.IO can run on more than one pod, consistent REST URLs, React Router framework mode on the web, and new features.
