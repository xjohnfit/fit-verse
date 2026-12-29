# Backend

The Express + MongoDB API in `backend/`. Endpoints are listed in the [README](../../README.md#api-reference), and tests are in [testing.md](testing.md).

## Local environment

- The backend loads `.env.production` when `NODE_ENV=production` and `.env.development` otherwise (the keys are listed in `backend/.env.example`). The web app reads `frontend/.env` (`VITE_MODE`, `VITE_BACKEND_URL`). Mobile needs no env file, but an optional `mobile/.env.local` can point it at another API (see [mobile.md](mobile.md)).
- **Local dev stack:** `docker-compose.yml` at the repo root runs MongoDB 8 and the API. `docker compose up -d --build` starts both, and `docker compose stop` stops them. There's no restart policy, so they stay stopped after Docker restarts.
  - `mongodb` is bound to `127.0.0.1:27017` and keeps its data in the `fit-verse_mongodb-data` volume. The exercise library (46 documents) was copied from production on 2026-11-18. Everything else starts empty until you run `npm run seed`.
  - `backend` is built from `backend/Dockerfile.dev` and runs `npm run dev` (nodemon + ts-node) with `./backend` mounted at `/app`, so saving a file restarts it. An anonymous volume keeps the container's own `node_modules`, so after changing dependencies, run `docker compose up -d --build --renew-anon-volumes`.
  - The container reads `backend/.env.development` through `env_file`, and Compose overrides `MONGO_URI` to `mongodb://mongodb:27017/fit-verse`. `dotenv` never overwrites variables that are already set, so the app keeps Compose's values.
  - To run the API on the host instead, start only the database (`docker compose up -d mongodb`), then run `npm run dev` in `backend/`. That uses `.env.development`'s `mongodb://127.0.0.1:27017/fit-verse`. Use `127.0.0.1`, not `localhost`: Node can resolve `localhost` to IPv6 `::1`, where Docker isn't listening. Don't run both at once, since they share port 5000.
- **Production database:** `backend/.env.production` holds a working Atlas login for the live database, so anything that reads it (for example, running with `NODE_ENV=production`) changes real data. The deployed API gets its own login from the GitHub secret `MONGO_URI`.
- **Dev ports:** the API listens on 5000 and the web app on 5173. Vite has `strictPort` set, so it exits instead of moving to another port; that matters because the backend's Socket.IO origin list expects exactly 5173.
  - The web `.env` points at `localhost:5000`.
  - Mobile development runs use port 5000 too: `localhost` on the iOS Simulator, `10.0.2.2` on the Android emulator.
  - If the backend fails with `EADDRINUSE`, find what's holding the port with `lsof -nP -iTCP:5000 -sTCP:LISTEN`. On macOS, AirPlay Receiver can also take 5000.
- **Sample data:** `npm run seed` (in `backend/`, on the host, with the `mongodb` container running) fills the local database with people, posts, chats, workouts, templates and meals around one registered account.
  - `npm run seed -- <username>` moves the sample data to another account instead of adding a second set. Add `--bulk` for 1,000 random users too.
  - `npm run seed -- --clear` removes the sample data. It leaves the height, weight, goal and nutrition goals that the seed filled in on the account.
  - It's safe to run again: it replaces its own records (tagged `seed: 'sample-data'`) and leaves the rest alone. Run it again when "today" and "this week" look empty.
  - The database address is hardcoded to the local one, so it can't reach production. Sample users share the password `Password123!`.
  - Don't give sample posts a Cloudinary image: deleting a post also deletes its image there.

## Architecture

- **Layout:** `routes/` → `controllers/` → `models/` (Mongoose). There's no service layer, so business logic lives in the controllers. Every route is under `/api/*` (mounted in `app.ts`), and `/api/users` is mounted twice (`userRoutes` and `blockRoutes`). The REST style is mixed: workouts, templates and folders use HTTP verbs on resources, while nutrition, posts and auth use action paths like `/add`, `/delete/:id` and `/create`.
- **Startup is split in two:** `app.ts` builds and exports the Express app, and importing it opens no port and no database connection. `index.ts` connects to MongoDB, creates the HTTP server, attaches Socket.IO's `io` (created in `config/socket.io.ts`) and listens. `import './config/loadEnv'` must stay the first import in `index.ts`, because other modules read env when they're imported.
- **Auth:** login and register set a 30-day JWT in the httpOnly cookie `fit-verse-token` (`utils/generateToken.ts`). It's `sameSite: 'lax'`: the web app and API are on different subdomains but the same site (codewithxjohn.com), so the browser still sends it, while other websites can't. Clear it with `clearAuthCookie(res)`, which reuses the options it was set with (a browser only deletes a cookie whose name and path match). The API parses JSON bodies only, with no `express.urlencoded`, so a form posted from another site arrives empty. Express 5 leaves `req.body` undefined when no parser matched, so a middleware in `app.ts` defaults it to `{}`, and handlers can destructure it safely. `protect` loads `req.user` (without the password), `optionalAuth` attaches it when present, and `admin` checks `req.user.admin`. There are no refresh tokens. The mobile app uses the same cookie through the native cookie store. Take the acting user's identity from `req.user`, never from request params or the body. When a route still receives the user's own ID from the client, check it matches and return 403 if it doesn't, as `getActingUserId()` does in `messageController.ts`.
- **Errors and response shapes are inconsistent:**
  - Controllers wrapped in `express-async-handler` set `res.status()` and then `throw`. `middlewares/errorMiddleware.ts` turns that into `{ success: false, error, message, path, method, timestamp, stack? }`.
  - The workout, template, folder, nutrition, custom-category, report and block controllers catch their own errors and respond with `{ success, data, message }` or a bare `{ message }`.
  - Others return raw documents.

  Check the specific controller before writing client code against it.
- **Images:** clients send base64 data URIs inside JSON, which is why the body limit is 50 MB. Controllers upload them to Cloudinary (`fit-verse/users`, `fit-verse/posts`, `fit-verse/exercises` and `fit-verse/messages`; message images from before 2026-11-18 sit at the account root) and store the `secure_url`.
  - Only pass `cloudinary.uploader.upload()` a string that passed `isImageDataUri()` (`utils/imageDataUri.ts`), and use `resource_type: 'image'`. The SDK treats any other string as a URL to fetch or a file path on the server to upload.
- **Realtime:** after connecting, clients emit `user-online` with their user ID. `config/socket.io.ts` keeps a userId → socketId map in memory and broadcasts `online-users`. Controllers emit `new-message` with `io.to(getReceiverSocketId(id))`. They send an Expo push notification (`utils/pushNotifications.ts`, one `expoPushToken` per user) only when the receiver has no connected socket.
- **External APIs:** FatSecret is proxied server-side with OAuth 1.0 signing (`controllers/fatSecretController.ts`). Its credentials are read from env at request time.
- **Health:** `/api/health` returns an HTML page with status 200 even when MongoDB is disconnected. The Kubernetes probes use it.

## Data model gotchas

- Each model names its owner field differently: `userId` (Workout, WorkoutTemplate, WorkoutTemplateFolder), `user` (NutritionEntry, CustomCategory, SupportTicket), `author` (Post), `senderId`/`receiverId` (Message), `from`/`to` (Notification), `reporter`/`reportedUser` (Report). Check the schema before writing a query.
- `Workout.templateId` references `'Template'`, which isn't a registered model (the model is `WorkoutTemplate`), so populating it fails.
- Workout set weights are stored in **lbs**. `workoutController` converts them on create (user's unit → lbs) and on read (lbs → `user.weightUnit`) with `utils/weightConversion.ts`. `updateWorkout` doesn't convert. A template's `targetWeight` is stored as typed and never converted.
- Clients send a nutrition `date` as `YYYY-MM-DD`, and the server turns it into a day range in its own timezone (UTC in Kubernetes). Without a `date`, the server uses its own "today".
- Users can have at most 3 custom meal categories (the controller enforces this).
- Registering automatically follows the `xjohnfit` account (`authController.registerUser`).
- Blocking is enforced by hand in every query that returns other users' content (feeds, user posts, messages, suggestions), in both directions (`blockedUsers` on either user). Any new query of that kind needs the same filter.
- Account deletion is a manual cascade in `authController.deleteUser`. Add any new user-owned collection there.
- The User `pre('save')` hook hashes passwords, but `insertMany` skips it (the seed script pre-hashes for that reason).
