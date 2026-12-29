<div align="center">

<img src="frontend/public/fit-verse-logo-no-bg.png" alt="FitVerse logo" width="200">

# FitVerse

A fitness social app: log workouts and meals, share progress, and message friends, on the web and on your phone.

[![CI](https://github.com/xjohnfit/fit-verse/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/xjohnfit/fit-verse/actions/workflows/ci.yml)

**[Live app](https://fitverse.codewithxjohn.com) · [Roadmap](docs/roadmap.md) · [API reference](#api-reference) · [Report a bug](https://github.com/xjohnfit/fit-verse/issues)**

</div>

## What it does

- **Workouts:** an exercise library, freestyle or template-based workouts with sets, reps, weight and a rest timer, template folders, and workout history in kg or lbs
- **Nutrition:** food search through FatSecret, daily meals with calorie and macro totals, goals, and up to 3 custom meal categories
- **Social:** posts with images, likes, comments, follows and notifications
- **Messages:** real-time one-to-one chat with images and shared workout templates, plus push notifications on mobile
- **Safety:** blocking, reporting, support tickets and admin moderation

FitVerse was built in 2025 and is being brought up to a professional standard before a public launch. The [roadmap](docs/roadmap.md) has the plan and the reasons behind it.

## Stack

| Part | Built with |
| --- | --- |
| [`backend/`](backend/) | Express 5, TypeScript, MongoDB with Mongoose, Socket.IO, JWT cookie auth |
| [`frontend/`](frontend/) | React 19, Vite, React Router, Redux Toolkit with RTK Query, Tailwind CSS 4, shadcn/ui |
| [`mobile/`](mobile/) | React Native with Expo and Expo Router, Redux Toolkit with RTK Query |
| Services | MongoDB Atlas, Cloudinary (images), FatSecret (food data), Expo push notifications |
| Infrastructure | Docker, Kubernetes with Traefik and cert-manager, GitHub Actions, EAS for mobile builds |

The web and mobile apps share one API. The three folders are independent npm projects: there's no root `package.json`, so run npm commands inside each folder.

## Local setup

You need Node.js 20 or newer, npm, Git and Docker Desktop.

### 1. API and database

```bash
git clone https://github.com/xjohnfit/fit-verse.git
cd fit-verse/backend
npm install
cp .env.example .env.development
```

Fill in `backend/.env.development` using the [table below](#environment-variables). Then start MongoDB and the API from the repo root:

```bash
cd ..
docker compose up -d --build
```

The API runs at <http://localhost:5000> and restarts when you save a file. Check it at <http://localhost:5000/api/health>. The database starts empty, including the exercise library.

| Command | What it does |
| --- | --- |
| `docker compose ps` | Shows whether both services are running |
| `docker compose logs -f backend` | Follows the API logs |
| `docker compose stop` | Stops everything and keeps the data |
| `docker compose up -d --build --renew-anon-volumes` | Needed after a backend dependency changes |

### 2. Web app

```bash
cd frontend
npm install
cp .env.example .env
```

Set `VITE_MODE=development` and `VITE_BACKEND_URL=http://localhost:5000` in `frontend/.env`, then run:

```bash
npm run dev
```

The web app runs at <http://localhost:5173>.

### 3. Mobile app

```bash
cd mobile
npm install
npx expo start
```

- **iOS Simulator:** press `s` to switch to Expo Go, then `i`.
- **Android emulator:** press `s` to switch to Expo Go, then `a`.
- **A physical phone** needs a FitVerse development build, because the App Store's Expo Go only runs the newest Expo SDK. [`docs/claude/mobile.md`](docs/claude/mobile.md) has the steps.

Development runs use your local API, and release builds use the live one.

### Checks

| Folder | Commands |
| --- | --- |
| `backend/` | `npm test` (in-memory MongoDB, no Docker or `.env` needed), `npm run build` |
| `frontend/` | `npm run build` (typecheck and production build), `npm run lint` |
| `mobile/` | `npx tsc --noEmit`, `npm run lint`, `npm run format:check` (`npm run format` fixes it), `npm run unused` (unused code and packages) |

Mobile lint has no errors, only known warnings, and CI fails on a new error. Web lint still reports known problems, so compare against `main`. The mobile tests run with `npm test` in `mobile/`. The web app has no tests yet.

## Environment variables

`.env` files are never committed.

### `backend/.env.development`

| Variable | Value |
| --- | --- |
| `NODE_ENV` | `development` |
| `PORT` | `5000` |
| `FRONTEND_URL` | `http://localhost:5173`, the web address the API accepts requests from |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/fit-verse`. Docker Compose replaces it inside the container. |
| `JWT_SECRET` | A long random string that signs login tokens |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | From a [Cloudinary](https://cloudinary.com) account, for image uploads |
| `FATSECRET_CONSUMER_KEY`, `FATSECRET_CONSUMER_SECRET` | From the [FatSecret Platform API](https://platform.fatsecret.com), for food search |

### `frontend/.env`

| Variable | Value |
| --- | --- |
| `VITE_MODE` | `development` uses `VITE_BACKEND_URL`. Anything else uses the live API. |
| `VITE_BACKEND_URL` | `http://localhost:5000` |

### `mobile/.env.local` (optional)

| Variable | Value |
| --- | --- |
| `EXPO_PUBLIC_API_URL` | Sends a development run to another API, such as `http://<your computer's LAN IP>:5000` for a physical phone |

## API reference

- **Base URL:** `https://api.fitverse.codewithxjohn.com/api`, or `http://localhost:5000/api` locally
- **Bodies** are JSON. Images are sent as base64 data URIs inside the JSON.
- **Login** sets a 30-day JWT in the httpOnly cookie `fit-verse-token`, which later requests must send.
- **Access:** 🌐 public, 🔒 logged in, 🛡️ admin only
- **Response shapes** differ between endpoints: some return the document itself, others `{ success, data, message }`.

### Auth: `/auth`

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| POST | `/register` | 🌐 | Create an account and log in. Body: `name`, `username`, `email`, `password` (8 characters or more), `gender` |
| POST | `/login` | 🌐 | Log in. Body: `email`, `password` |
| POST | `/logout` | 🌐 | Clear the login cookie |
| PUT | `/update-password` | 🔒 | Body: `currentPassword`, `newPassword` |
| DELETE | `/delete` | 🔒 | Delete your account |

### Users: `/users`

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/profile` | 🔒 | Your profile |
| PUT | `/profile` | 🔒 | Update your profile, such as `name`, `goal`, `height`, `weight`, `weightUnit` (`kg` or `lbs`), `restTimer` or `photo` |
| PUT | `/nutrition-goals` | 🔒 | Body: `calories`, `protein`, `carbs`, `fats` |
| GET | `/profile/view/suggested` | 🔒 | Suggested users to follow |
| GET | `/profile/view/:username` | 🔒 | Another user's profile |
| POST | `/profile/follow/:username` | 🔒 | Follow, or unfollow if you already do |
| GET | `/following` | 🔒 | The users you follow |
| POST | `/push-token` | 🔒 | Save this device's Expo push token. Body: `pushToken` |
| POST | `/block/:userId` | 🔒 | Block a user |
| DELETE | `/block/:userId` | 🔒 | Unblock a user |
| GET | `/blocked` | 🔒 | The users you blocked |
| GET | `/block-status/:userId` | 🔒 | Whether you blocked a user, or they blocked you |
| GET | `/admin/users` | 🛡️ | All users |
| PUT | `/admin/users/:userId/role` | 🛡️ | Body: `admin` (true or false) |

### Posts: `/posts`

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/feed` | 🔒 | Everyone's posts |
| GET | `/feed/followed` | 🔒 | Your posts and those of users you follow |
| GET | `/user/:username` | 🔒 | One user's posts |
| POST | `/create` | 🔒 | Body: `content`, `image` |
| DELETE | `/delete/:postId` | 🔒 | Delete your post |
| POST | `/like/:postId` | 🔒 | Like, or unlike if you already did |
| POST | `/comment/:postId` | 🔒 | Body: `comment` |
| DELETE | `/comment/:postId/:commentId` | 🔒 | Delete your comment |

### Messages: `/messages`

New messages also arrive live through Socket.IO, as `new-message` events.

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/users/:userId` | 🔒 | Your conversations. `:userId` is your own id. |
| GET | `/:senderId/:receiverId` | 🔒 | Messages with one user. `:senderId` is your own id. Query: `limit` (50 by default), `before` |
| POST | `/send` | 🔒 | Body: `senderId` (your own id), `receiverId`, and `text` or `image` |
| POST | `/share-template` | 🔒 | Send a workout template. Body: `senderId` (your own id), `receiverId`, `templateId` |
| POST | `/mark-read` | 🔒 | Body: `userId` (your own id), `otherUserId` |

### Notifications: `/notifications`

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/` | 🔒 | Your notifications. This also marks them as read. |
| DELETE | `/` | 🔒 | Delete all your notifications |

### Workouts: `/workouts`

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/` | 🔒 | Your 50 latest workouts, in your weight unit |
| POST | `/` | 🔒 | Body: `workoutType` (`freestyle` or `template`), `exercises`, `duration`, `completedAt`, `notes`, `templateId`, `templateName` |
| GET | `/stats` | 🔒 | Total workouts, and workouts this week |
| GET, PUT, DELETE | `/:id` | 🔒 | Read, update or delete one workout |

### Workout templates: `/workout-templates`

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/` | 🔒 | Your templates |
| POST | `/` | 🔒 | Body: `name`, `description`, `exercises`, `folderId`, `isPublic` |
| GET, PUT, DELETE | `/:id` | 🔒 | Read, update or delete one template |
| PATCH | `/:id/move` | 🔒 | Body: `folderId`, or `null` to take it out of its folder |
| POST | `/import/:id` | 🔒 | Copy a shared template into your own |

### Template folders: `/workout-template-folders`

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/` | 🔒 | Your folders, in order |
| POST | `/` | 🔒 | Body: `name`, `color` |
| PUT | `/reorder` | 🔒 | Body: `folderIds`, in the new order |
| PUT | `/:id` | 🔒 | Body: `name`, `color` |
| DELETE | `/:id` | 🔒 | Delete a folder |

### Exercises: `/exercises`

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/` | 🌐 | The exercise library |
| GET | `/by-category` | 🌐 | The same, grouped by category |
| GET | `/:id` | 🌐 | One exercise |
| POST | `/` | 🛡️ | Body: `name`, `description`, `instructions`, `category`, `image` |
| PUT, DELETE | `/:id` | 🛡️ | Update or delete an exercise |

### Nutrition: `/nutrition`, `/custom-categories` and `/fatsecret`

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/nutrition` | 🔒 | One day's entries and totals. Query: `date` (`YYYY-MM-DD`, today by default) |
| POST | `/nutrition/add` | 🔒 | Body: `date`, `mealCategory` (`breakfast`, `lunch`, `dinner`, `snack` or `custom`), `customCategoryId`, `foodItem`, `calories`, `protein`, `carbs`, `fats` |
| DELETE | `/nutrition/delete/:entryId` | 🔒 | Delete an entry |
| GET | `/custom-categories` | 🔒 | Your custom meal categories |
| POST | `/custom-categories/add` | 🔒 | Body: `name` (up to 20 characters), `color`. At most 3 per user. |
| DELETE | `/custom-categories/delete/:categoryId` | 🔒 | Delete a category |
| GET | `/fatsecret/autocomplete` | 🔒 | Food name suggestions. Query: `expression`, `max_results` (up to 10), `region` |
| GET | `/fatsecret/search` | 🔒 | Search foods. Query: `search_expression`, `page_number`, `max_results` |
| GET | `/fatsecret/food/:foodId` | 🔒 | One food's details |

### Reports: `/reports`

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| POST | `/` | 🔒 | Body: `reportedUserId`, `reportedPostId` (optional), `reason` (`harassment`, `hate_speech`, `spam`, `inappropriate_content`, `violence` or `other`), `description` |
| GET | `/my-reports` | 🔒 | Reports you sent |
| GET | `/` | 🛡️ | All reports. Query: `status`, `reason`, `page`, `limit` |
| GET, DELETE | `/:reportId` | 🛡️ | Read or delete one report |
| PUT | `/:reportId` | 🛡️ | Body: `status` (`pending`, `reviewed`, `resolved` or `dismissed`), `actionTaken` (`warning`, `suspend`, `ban`, `content_removed` or `no_action`), `adminNotes` |

### Support: `/support`

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| POST | `/` | 🌐 | Open a ticket. Body: `subject`, `description`, `category` (`technical`, `account`, `billing`, `feedback` or `other`), `priority`, and `contactEmail` when logged out |
| GET | `/my-tickets` | 🔒 | Your tickets. Query: `status`, `category` |
| GET, DELETE | `/:id` | 🔒 | Read or delete a ticket |
| PATCH | `/:id` | 🔒 | Body: `status` (`open`, `in-progress`, `resolved` or `closed`), and `priority` for admins |
| POST | `/:id/messages` | 🔒 | Body: `message` |
| GET | `/admin/all` | 🛡️ | All tickets. Query: `status`, `category`, `priority` |
| PATCH | `/admin/:id/assign` | 🛡️ | Body: `adminId` |
| GET | `/admin/stats` | 🛡️ | Ticket counts |

### Health

| Method | Path | Access | What it does |
| --- | --- | --- | --- |
| GET | `/health` | 🌐 | An HTML status page |
| GET | `/fatsecret/health` | 🌐 | FatSecret status |

## Deployment

- **CI** ([`ci.yml`](.github/workflows/ci.yml)) runs on every pull request and every push to `main`. It builds and tests the API, builds the web app, typechecks and tests the mobile app, and scans the repo with Trivy.
- **Deploy** ([`deploy.yml`](.github/workflows/deploy.yml)) is started by hand from `main`, so merging never deploys:
  1. It runs CI again on that commit.
  2. It builds both Docker images, scans them and pushes them to Docker Hub.
  3. It updates the Kubernetes secret, applies [`kubernetes/`](kubernetes/), restarts the pods, and checks that the live site and API answer.
- **Releases:** each production deploy gets a [GitHub release](https://github.com/xjohnfit/fit-verse/releases).
- **Mobile** ships separately, through EAS and TestFlight.

The GitHub secrets it needs, and the commands to run it, are in [`docs/claude/ci-and-github.md`](docs/claude/ci-and-github.md).

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md).

## License

```text
ISC License

Copyright (c) 2025 John Winchester

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
```
