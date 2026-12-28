import { screen, userEvent, waitFor } from '@testing-library/react-native';
import ChatScreen from '@/app/(tabs)/chat';
import { mockApi } from '@/test-utils/mockApi';
import { renderWithStore, signedIn, testUser } from '@/test-utils/renderWithStore';

jest.mock('expo-router', () => ({
    useRouter: () => ({ push: jest.fn() }),
    useLocalSearchParams: () => ({}),
}));

// Push notifications: they need a real phone
jest.mock('@/lib/notifications', () => ({
    addNotificationReceivedListener: () => ({ remove: jest.fn() }),
    addNotificationResponseReceivedListener: () => ({ remove: jest.fn() }),
    showMessageNotification: jest.fn(),
    setBadgeCount: jest.fn(),
}));

const friend = { _id: 'user-2', name: 'Sam Lee', username: 'samlee' };

const sentMessage = {
    _id: 'message-1',
    senderId: testUser._id,
    receiverId: friend._id,
    text: 'See you at the gym',
    createdAt: new Date().toISOString(),
};

describe('sending a chat message', () => {
    it('sends the text, shows the message and clears the input', async () => {
        const calls = mockApi({
            'GET /users/profile': { body: testUser },
            'GET /messages/users/user-1': { body: [friend] },
            'POST /messages/mark-read': { body: {} },
            'GET /messages/user-1/user-2': { body: { messages: [], hasMore: false } },
            'POST /messages/send': { body: sentMessage },
        });
        await renderWithStore(<ChatScreen />, signedIn);
        const user = userEvent.setup();

        // Open the conversation
        await user.press(await screen.findByText('Sam Lee'));
        await screen.findByText('Start a conversation');

        // Write and send
        const input = screen.getByPlaceholderText('Message Sam Lee...');
        await user.type(input, 'See you at the gym');
        await user.press(screen.getByRole('button', { name: 'Send message' }));

        // The message is on screen, the input is empty, and the API got the right data
        expect(await screen.findByText('See you at the gym')).toBeOnTheScreen();
        await waitFor(() => expect(input).toHaveDisplayValue(''));
        expect(calls.find((call) => call.route === 'POST /messages/send')?.body).toEqual({
            senderId: testUser._id,
            receiverId: friend._id,
            text: 'See you at the gym',
        });
    });
});
