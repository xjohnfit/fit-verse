import { screen, userEvent, waitFor } from '@testing-library/react-native';
import ProfileScreen from '@/app/(tabs)/profile';
import { mockApi } from '@/test-utils/mockApi';
import { renderWithStore, signedIn, testUser } from '@/test-utils/renderWithStore';

jest.mock('expo-router', () => ({
    useRouter: () => ({ push: jest.fn() }),
    useLocalSearchParams: () => ({}),
}));

const post = {
    _id: 'post-1',
    user: { _id: testUser._id, username: testUser.username },
    content: 'Leg day done',
    likes: [] as string[],
    comments: [],
    createdAt: new Date().toISOString(),
};

describe('liking a post', () => {
    it('sends the like and shows the new count', async () => {
        const routes = {
            'GET /users/profile': { body: { ...testUser, followers: [], following: [] } },
            'GET /posts/user/testuser': { body: [post] },
            'GET /notifications': { body: [] },
                        'POST /posts/like/post-1': { body: { message: 'Post liked', post } },
        };
        const calls = mockApi(routes);
        await renderWithStore(<ProfileScreen />, signedIn);

        const likeButton = await screen.findByRole('button', { name: 'Like post' });
        expect(likeButton).toHaveTextContent('0');

        // The next time the app loads the posts, the like is there
        routes['GET /posts/user/testuser'] = { body: [{ ...post, likes: [testUser._id] }] };
        await userEvent.setup().press(likeButton);

        await waitFor(() =>
            expect(screen.getByRole('button', { name: 'Unlike post' })).toHaveTextContent('1')
        );
        expect(calls.filter((call) => call.route === 'POST /posts/like/post-1')).toHaveLength(1);
    });
});
