import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockApi, unexpectedCalls } from './mockApi';

// Phone storage: an in-memory version that ships with the package
jest.mock('@react-native-async-storage/async-storage', () =>
    require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Icons: they load a font in the background, which the tests don't need
jest.mock('@expo/vector-icons', () => ({ Ionicons: () => null }));

// Notch and home bar sizes: fixed values that ship with the package
jest.mock(
    'react-native-safe-area-context',
    () => require('react-native-safe-area-context/jest/mock').default,
);

// No route has a reply until the test calls mockApi() itself
beforeEach(() => {
    mockApi({});
});

// Any request the test didn't plan for fails it
afterEach(() => {
    expect(unexpectedCalls.splice(0)).toEqual([]);
});

// No test sees data left by the one before it
afterEach(async () => {
    await AsyncStorage.clear();
});
