// React
import { useEffect, useState } from 'react';

// Third-party libraries
import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { fonts } from '../lib/fonts';
import { registerForPushNotificationsAsync } from '../lib/notifications';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';

// Local imports
import store from '../store';
import { restoreCredentials, setCredentials } from '../slices/authSlice';
import { useSocket } from '../hooks/useSocket';
import * as Notifications from 'expo-notifications';
import { useAppSelector, useAppDispatch } from '../hooks/useRedux';
import AppToast from '@/components/ui/AppToast';

import { useUpdatePushTokenMutation } from '../slices/notificationApiSlice';
import { useGetUserProfileQuery } from '../slices/usersApiSlice';

// Configure notification handler at app level for background notifications
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldSetBadge: true,
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
    }),
});

// Keep the native splash on screen until the fonts are loaded and the saved
// user is restored, so the app opens with no blank flash or font change.
SplashScreen.preventAutoHideAsync().catch(() => {});

function RootLayoutContent() {
    // Initialize socket connection
    useSocket();

    const dispatch = useAppDispatch();
    const { userInfo } = useAppSelector((state) => state.auth);
    const userId = userInfo?._id;
    // Ready to show: a font that fails to load must not block the app
    const [isUserRestored, setIsUserRestored] = useState(false);
    const [fontsLoaded, fontError] = useFonts(fonts);
    const isAppReady = isUserRestored && (fontsLoaded || fontError !== null);

    // Fetch fresh user profile from server when user is authenticated
    const { data: freshUserProfile } = useGetUserProfileQuery(undefined, {
        skip: !userId, // Only fetch if user is logged in
    });

    // Update Redux with fresh data from server
    useEffect(() => {
        if (freshUserProfile) {
            dispatch(setCredentials(freshUserProfile));
        }
    }, [freshUserProfile, dispatch]);

    useEffect(() => {
        // Restore user credentials from AsyncStorage on app start
        const restoreUser = async () => {
            try {
                const userInfo = await AsyncStorage.getItem('userInfo');
                if (userInfo) {
                    store.dispatch(restoreCredentials(JSON.parse(userInfo)));
                }
            } catch (error) {
                console.error('Failed to restore user credentials:', error);
            } finally {
                setIsUserRestored(true);
            }
        };

        restoreUser();
    }, []);

    // Hide the native splash once everything is ready
    useEffect(() => {
        if (isAppReady) {
            SplashScreen.hideAsync().catch(() => {});
        }
    }, [isAppReady]);

    // Save this phone's push token, once per signed-in user
    const [updatePushToken] = useUpdatePushTokenMutation();

    useEffect(() => {
        if (!userId) return;

        const registerToken = async () => {
            const token = await registerForPushNotificationsAsync();
            if (token) {
                await updatePushToken(token);
            }
        };

        registerToken();
    }, [userId, updatePushToken]);

    // The native splash still covers the screen here
    if (!isAppReady) {
        return null;
    }

    return (
        <>
            {/* Dark clock and icons in light mode, light ones in dark mode */}
            <StatusBar style="auto" />
            <Stack screenOptions={{ headerShown: false }} />
            <AppToast />
        </>
    );
}

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <Provider store={store}>
                <RootLayoutContent />
            </Provider>
        </SafeAreaProvider>
    );
}
