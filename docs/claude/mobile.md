# Mobile app

The Expo / React Native app in `mobile/`.

## Running and releasing

- **Mobile on a phone runs in a development build** (`expo-dev-client`), because the App Store's Expo Go only supports the newest Expo SDK.
  - `npx expo start` serves the JavaScript to the installed development build. Scan the QR code, or enter `http://<Mac LAN IP>:8081`.
  - In the iOS Simulator, press `s` to switch to Expo Go, then `i`.
  - Rebuild the development build only after adding native code or upgrading Expo: `npx eas-cli build --profile development --platform ios`. Devices are registered with `npx eas-cli device:create`.
  - Releases use `npm run testflight` (production profile; build numbers are remote and auto-incremented).
  - The development build and the TestFlight app share a bundle ID, so installing one replaces the other.
- **Mobile API target:** `mobile/lib/apiConfig.ts` chooses it, so nothing needs switching before a release. `npx expo start` (`__DEV__` is true) uses the local backend. Release builds (EAS / TestFlight) use the live API, which the `production` profile in `mobile/eas.json` also pins with `EXPO_PUBLIC_API_URL`. To point a development run elsewhere (the live API, or a LAN IP for a physical phone), set `EXPO_PUBLIC_API_URL` in `mobile/.env.local`, which git ignores, and restart Expo.

## Architecture

- Expo SDK 54 and React Native 0.81 (New Architecture), with Expo Router 6, typed routes and the React Compiler (both switched on in `app.json` under `experiments`). The native `ios/` and `android/` folders are gitignored, and EAS generates them at build time.
- `app/_layout.tsx` is the root Stack. It loads the fonts and restores `userInfo` from AsyncStorage before the splash screen hides, refreshes the profile from the API, saves the Expo push token once per signed-in user, and sets the app's only notification handler. The tabs live in `app/(tabs)/` (dashboard, profile, chat, nutrition, workout), and `settings` is hidden from the tab bar with `href: null`.
- The Redux setup matches the web app. Use `hooks/useRedux.ts` (`useAppSelector`, `useAppDispatch`). `authSlice` writes to AsyncStorage inside its reducers, and `slices/apiSlice.ts` logs the user out on any 401.
- **Backend URL:** `lib/apiConfig.ts` is the only place that chooses it. `slices/apiSlice.ts` (REST, re-exported as `baseUrl` for a few slices) and `hooks/useSocket.ts` (Socket.IO) both import from it.
- **Styling, redesigned screens:** use the Volt theme, described in [Theme](#theme).
- **Styling, screens not redesigned yet:** each component has a StyleSheet module at `styles/<area>/<Name>Styles.ts` that default-exports `createStyles(isDark)`, with hard-coded hex values. Components call it with `useColorScheme()` inside `useMemo`. Each screen moves to the theme in its own redesign ticket.
- **AsyncStorage keys:** `userInfo`, the in-progress workout (`workout_start_time`, `workout_exercises`, `workout_active_rest_timer`, …), and 24-hour chat caches named `messages_cache_<idA>_<idB>` (`lib/messageCache.ts`).
- **The workout in progress** is cleared only by `endWorkout` in `startWorkoutScreen.tsx`, after the save succeeded, or by Cancel. A failed save stops and clears nothing. When a workout started from a template is reopened, its saved sets are kept and the template isn't loaded over them.
- **Notifications:** call `Notifications.setNotificationHandler` only in `app/_layout.tsx`. The handler is global, and a second call replaces it. On iOS, a notification without `content.sound` plays no sound.

## Theme

The [FitVerse Volt](https://www.figma.com/design/1mTOImnb0yS79T6RlSqHXb) Figma file is the source of truth. Change a value there first, then in `lib/theme.ts`.

- **`lib/theme.ts`** holds `colors` (dark and light), `spacing`, `radius` and `textStyles`. **`lib/fonts.ts`** lists the font files the app loads.
- **`useTheme()`** (`hooks/useTheme.ts`) returns `{ colors, isDark }` for the phone's current setting. Import `spacing`, `radius` and `textStyles` directly, because they're the same in both modes.

```tsx
const createStyles = (colors: ThemeColors) =>
    StyleSheet.create({
        card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.lg },
        title: { ...textStyles.h2, color: colors.foreground },
    });

const { colors } = useTheme();
const styles = useMemo(() => createStyles(colors), [colors]);
```

- **Never add `fontWeight` to a text style.** Each weight is its own font file, so the weight is part of the `fontFamily` name. For a new weight, add its file to `lib/fonts.ts`.
- **Text on `primary` is always `primaryForeground`** (dark). For lime-looking text and icons on a normal surface, use `link`, which turns olive in light mode. `primary` as text can't be read on white.
- **`folder.*` colors are for icons.** They're checked at 3 to 1, not the 4.5 to 1 that text needs.
- **A new text and background pair** goes into the list in `__tests__/theme.test.tsx`, which checks WCAG AA contrast in both modes.

## Shared components

`components/ui/` holds the shared components, built on the theme: `Button`, `IconButton`, `TextField`, `Card`, `Avatar`, `ScreenHeader`, `SegmentedControl`, `ListRow`, `EmptyState`, `Sheet`, `AppToast`, `Checkbox`, `ChoiceField`, `FieldError` and `LogoMark`. Use them in every redesigned screen instead of a new copy.

- **`Button`:** pass `loading` while its request runs. It also blocks presses, so a double tap can't send twice.
- **`TextField`:** show a validation error with `error`, not in an alert. `secureTextEntry` adds the show and hide button.
- **Two fields wrong, one message:** pass `invalid` to the `TextField` that has no message of its own. It only gets the red border.
- **A checkbox whose text has links in it:** pass `hideLabel` to `Checkbox` and put the text next to it, so screen readers can reach the links.
- **`ScreenHeader`** adds no space for the notch, so the screen adds the top inset.
- **`Avatar`** uses `expo-image`, so keep that package.
- **Toasts:** call `Toast.show({ type, text1, text2 })` from `react-native-toast-message`, with the type `success`, `error` or `info`. `AppToast` is rendered once, in `app/_layout.tsx`, and only sets how they look.
- **A toast shows behind an open `Sheet`,** because a `Modal` draws above everything. Show the error inside the sheet, or close it first.

## Sign-in, sign-up and legal screens

- **`components/auth/AuthScreen.tsx`** is the layout sign in and sign up share. They link to each other with `router.replace`, so Back always returns to the welcome screen.
- **Sign-up errors are worked out from the form on every render** by `lib/validateSignUp.ts`, and hidden until the first try. Only "taken" errors are stored, and `TAKEN_ERRORS` in `app/register.tsx` finds them by the API's exact message.
- **"Remember me" and "Forgot password?" do nothing yet.** They're kept for password reset, in Phase 11.
- **`components/legal/`** holds the layout and text pieces of the terms, privacy policy and EULA. A change to their text also changes `lastUpdated`.

## Icons

Redesigned screens use `lucide-react-native`, so mobile, web and Figma share one icon set (decided 2026-12-29). Screens not redesigned yet still use Ionicons, and each one switches in its own redesign ticket.

- **Import each icon from its own file:** `import Eye from 'lucide-react-native/icons/eye'`. `import { Eye } from 'lucide-react-native'` loads every icon and adds about 2.3 MB to the app's JavaScript. `import type { LucideIcon } from 'lucide-react-native'` is fine, because types are removed at build time.
- **An icon-only button is an `IconButton`** (`components/ui/IconButton.tsx`), which has a 44 by 44 touch target and requires a label for screen readers.
- **Jest** needs the `.mjs` line in `jest.config.js` to read these files.

## Packages and unused code

- **`npm run unused`** runs `knip`, which lists files, exports and packages that nothing uses. Search for a name before deleting it. The script can't be called `knip`, because `expo-doctor` rejects a script named after an installed command.
- **The exported `...ApiSlice` objects show up in that list on purpose.** Every slice exports its object, although most screens import only the hooks.
- **`babel-preset-expo` is listed in `package.json`** because `babel.config.js` uses it. Without the entry, a reinstall can move it out of reach, and then every test and the app bundle fail.
- **`@react-navigation/*` isn't listed,** because `expo-router` installs its own copy.
- **npm rewrites `package.json` with 2 spaces.** Run `npm run format` after adding or removing a package.
