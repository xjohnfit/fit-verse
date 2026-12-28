import type { ReactElement } from 'react';
import { Provider } from 'react-redux';
import { render } from '@testing-library/react-native';
import { setupStore, type RootState } from '@/store';

// The signed-in user for tests that need one
export const testUser = {
    _id: 'user-1',
    name: 'Test User',
    username: 'testuser',
    email: 'test@example.com',
};

export const signedIn: Partial<RootState> = {
    auth: { userInfo: testUser, isAuthenticated: true },
};

// Renders a screen with its own new store
export async function renderWithStore(ui: ReactElement, preloadedState?: Partial<RootState>) {
    const store = setupStore(preloadedState);
    await render(<Provider store={store}>{ui}</Provider>);
    return store;
}
