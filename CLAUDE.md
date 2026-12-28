# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository. It holds the rules most tasks need. The details are in `docs/claude/`.

## Read before you change something

| Before changing | Read |
| --- | --- |
| Anything in `backend/`, the local Docker stack, `.env` files or a database query | [`docs/claude/backend.md`](docs/claude/backend.md) |
| Anything in `frontend/` | [`docs/claude/frontend.md`](docs/claude/frontend.md) |
| Anything in `mobile/`, or a mobile build or release | [`docs/claude/mobile.md`](docs/claude/mobile.md) |
| Tests or lint | [`docs/claude/testing.md`](docs/claude/testing.md) |
| Workflows, Dockerfiles, `kubernetes/`, secrets, or before a deploy | [`docs/claude/ci-and-github.md`](docs/claude/ci-and-github.md) |
| The plan, or what comes next | [`docs/roadmap.md`](docs/roadmap.md) |

The [`README.md`](README.md) has the setup steps, the environment variables and the API reference. Add a new gotcha to the matching file above, not here, unless most tasks need it.

## Overview

FitVerse is a fitness social app: one Express + MongoDB API (`backend/`) serving a React web app (`frontend/`) and an Expo / React Native app (`mobile/`). These are three independent npm projects with no root `package.json` or workspaces, so install and run everything inside each folder.

Design files and images (the Volt rebrand is in progress):

- **Images the apps load** live in `mobile/assets/` and `frontend/public/`. The logo files are the same in both, so change them together. The mobile app icon is `mobile/assets/fit-verse-logo.png` (set in `mobile/app.json`). A store-ready icon must be a full-bleed 1024×1024 square with no transparency or rounded corners, because iOS applies its own mask.
- **Screen designs** live in the Figma file [FitVerse Volt](https://www.figma.com/design/1mTOImnb0yS79T6RlSqHXb), the source of truth for the brand and every screen. `design/brand/` holds only the logo's SVG masters, and [`design/README.md`](design/README.md) lists them. Neither app uses the new logo yet.
- **Marketing files** live only in Google Drive, never in this repo: `My Drive/FitVerse/Marketing/<yyyy-mm>/` ([folder](https://drive.google.com/drive/folders/1Th3RHzIylWM3huj1X9k1bJAZywCfyUgx)), with a `README.md` there.
- Image files use kebab-case names. The repo is public, so any image committed here is public too.

- Live: web at <https://fitverse.codewithxjohn.com>, API at <https://api.fitverse.codewithxjohn.com>, iOS through TestFlight (EAS).
- [`docs/roadmap.md`](docs/roadmap.md) holds the plan, the work order and the reasons. This repo is public, so never describe an open security hole in it, or in an issue or PR.
- The code was generated in 2025 with an older AI tool and predates the owner's current conventions (see [Legacy patterns](#legacy-patterns)).

## Commands

|           | backend/                                                                             | frontend/                                | mobile/                                  |
| --------- | ------------------------------------------------------------------------------------ | ---------------------------------------- | ---------------------------------------- |
| Dev       | `docker compose up -d --build` (repo root: MongoDB + API with hot reload, port 5000) | `npm run dev` (Vite, port 5173)          | `npx expo start` (`-c` clears the cache) |
| Typecheck | `npm run build` (tsc → `dist/`)                                                      | `npm run build` (`tsc -b && vite build`) | `npx tsc --noEmit`                       |
| Lint      | broken: ESLint isn't installed and has no config                                     | `npm run lint`                           | `npm run lint` (expo lint)               |
| Format    | none                                                                                 | none                                     | `npm run format`                         |
| Tests     | `npm test` (Vitest + supertest)                                                      | none (`npm test` is a stub)              | `npm test` (Jest)                        |

- **Formatting:** run `npm run format` in `mobile/` before committing, because CI fails on an unformatted file. `backend/` and `frontend/` have no Prettier config, so match the surrounding file (mostly 4-space indent and single quotes).

## Rules most tasks need

- **`backend/.env.production` holds a working login for the live database.** Never run anything that reads it (for example, with `NODE_ENV=production`) without meaning to change real data.
- **Mirror every API change in both clients.** The RTK Query slices exist twice (`frontend/src/slices/` and `mobile/slices/`), and the copies have drifted apart. Mobile has no `supportApiSlice`. Types are duplicated too: web keeps them in `screens/**/<feature>.types.ts` and mobile in `types/`.
- **Take the acting user from `req.user`,** never from request params or the body. If a route still receives the user's own ID, return 403 when it doesn't match.
- **Any query that returns other users' content needs the block filter,** in both directions.
- **A new user-owned collection** must be added to the account deletion in `authController.deleteUser`.
- **Check the model and the controller first.** Owner fields and response shapes differ between them.
- **Only upload a string that passed `isImageDataUri()`** to Cloudinary.
- **Disable a button while its request is running,** so a double click can't send it twice.
- **Clean up while redesigning mobile.** Each mobile redesign ticket also fixes the bugs, unused code and duplicates in the files it touches. The rules are in [Phase 10](docs/roadmap.md#phase-10-mobile-restructure-and-redesign) of the roadmap.
- **Merging never deploys,** and `main` only changes through a pull request with passing checks.

## Legacy patterns

The code predates the owner's current defaults. Point these out when you touch them, but don't refactor wholesale unless asked:

- **Config and validation:** `process.env` is read all over the code (often with `!`), and there's no zod-validated env module. Request bodies are checked with ad hoc `if` statements instead of zod.
- **Missing infrastructure:** no helmet, no rate limiting, no error monitoring, and `console.log` instead of structured logging.
- **Outdated tooling:** `express-async-handler` (unnecessary on Express 5), and ts-node + nodemon instead of tsx.
- **Typing:** `any` is widespread, and most RTK Query endpoints are untyped `builder.query({...})` calls.
- **Old versions:** the Docker images use Node 20 (end of life April 2026), and mobile is on Expo SDK 54 (the latest is 58).
- **Missing tests:** the web app has none, and mobile covers only its main flows.
