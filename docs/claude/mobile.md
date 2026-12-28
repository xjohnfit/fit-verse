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
- `app/_layout.tsx` is the root Stack. It restores `userInfo` from AsyncStorage, refreshes the profile from the API, registers the Expo push token, and sets the app's only notification handler. The tabs live in `app/(tabs)/` (dashboard, profile, chat, nutrition, workout), and `settings` is hidden from the tab bar with `href: null`.
- The Redux setup matches the web app. Use `hooks/useRedux.ts` (`useAppSelector`, `useAppDispatch`). `authSlice` writes to AsyncStorage inside its reducers, and `slices/apiSlice.ts` logs the user out on any 401.
- **Backend URL:** `lib/apiConfig.ts` is the only place that chooses it. `slices/apiSlice.ts` (REST, re-exported as `baseUrl` for a few slices) and `hooks/useSocket.ts` (Socket.IO) both import from it.
- **Styling:** each component has a StyleSheet module at `styles/<area>/<Name>Styles.ts` that default-exports `createStyles(isDark)`. Components call it with `useColorScheme()` inside `useMemo`. Colors are hard-coded hex values with no theme tokens. NativeWind isn't set up, although `tsconfig.json` still lists `nativewind-env.d.ts`.
- **AsyncStorage keys:** `userInfo`, the in-progress workout (`workout_start_time`, `workout_exercises`, `workout_active_rest_timer`, …), and 24-hour chat caches named `messages_cache_<idA>_<idB>` (`lib/messageCache.ts`).
- **Notifications:** call `Notifications.setNotificationHandler` only in `app/_layout.tsx`. The handler is global, and a second call replaces it. On iOS, a notification without `content.sound` plays no sound.
