import request from 'supertest';
import app from '../../app';
import User, { type IUser } from '../../models/userModel';

export const TEST_PASSWORD = 'Password123!';

// Creates a user, logs in through the real route, and returns the cookie
export async function createLoggedInUser(overrides: Partial<IUser> = {}) {
    // Unique values, so one test can create several users
    const username = `user-${crypto.randomUUID()}`;
    const user = await User.create({
        name: 'Test User',
        username,
        email: `${username}@example.com`,
        password: TEST_PASSWORD,
        gender: 'other',
        ...overrides,
    });

    // Log in like a real client
    const res = await request(app)
        .post('/api/auth/login')
        .send({ email: user.email, password: overrides.password ?? TEST_PASSWORD })
        .expect(201);

    // "name=value; Path=/; HttpOnly" → "name=value", what a browser sends back
    const cookie = res.get('Set-Cookie')![0].split(';')[0];

    return { user, cookie };
}
