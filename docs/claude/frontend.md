# Web app

The React app in `frontend/`.

- A React 19 single-page app built with Vite 7 and served by nginx in production (rendered in the browser, with an SPA fallback in `nginx.conf`).
- **Routing:** React Router 7 in data mode. Every route is declared in `src/main.tsx` with `createBrowserRouter`. `App.tsx` is the layout (Header, Footer, Toaster) and starts the socket. Protected routes are children of `components/common/PrivateRoute.tsx`, which only checks Redux `isAuthenticated`.
- **State:** Redux Toolkit.
  - The `auth` slice mirrors the logged-in user into localStorage `userInfo`. Dispatch `setCredentials` after any profile change to keep it in sync.
  - The `socket` slice holds the online users.
  - Server data goes through RTK Query. `src/slices/apiSlice.ts` defines the base query and cache tags, and each feature file adds endpoints with `apiSlice.injectEndpoints`.
- **API base URL:** `VITE_MODE=development` uses `${VITE_BACKEND_URL}/api`, and anything else uses the hard-coded production API. So production builds need no env vars, and CI builds without any.
- **UI:**
  - Styling: Tailwind CSS v4, configured in CSS (`src/index.css`, `@theme inline`).
  - Components: shadcn/ui (new-york style) in `components/ui/`, plus a few Aceternity registry components.
  - Also: class-based dark mode via next-themes (default dark), sonner toasts and lucide icons.
  - The path alias `@/` points at `src/`.
- Screens are grouped by feature in `src/screens/protected/<feature>/`, each with a `components/` folder and usually a `<feature>.types.ts`.
- Disable a button while the mutation it fires is running (`const [createPost, { isLoading: isCreatingPost }] = useCreatePostMutation()`, then `disabled={isCreatingPost}`), or a fast double click sends it twice. Many older web and mobile buttons don't do this yet; `CreatePostSection` and the mobile `CreatePostModal` do.
- The workout in progress lives in sessionStorage (`workout_*` keys, listed in `WORKOUT_KEYS` in `StartWorkoutScreen.tsx`).
  - Clear it only after the save succeeded, or a failed request loses the workout.
  - `workout_template_id` is written together with the template's exercises. If it matches when the screen opens, the saved sets are kept and the template isn't loaded over them.
