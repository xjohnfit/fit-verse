import request from 'supertest';
import { describe, expect, it } from 'vitest';
import app from '../app';
import User from '../models/userModel';
import { createLoggedInUser, TEST_PASSWORD } from './helpers/createLoggedInUser';

const newUser = {
    name: 'Ana Lima',
    username: 'ana',
    email: 'ana@example.com',
    password: TEST_PASSWORD,
    gender: 'female',
};

// Register
describe('POST /api/auth/register', () => {
    it('creates the user and sets the login cookie', async () => {
        const res = await request(app).post('/api/auth/register').send(newUser);

        expect(res.status).toBe(201);
        expect(res.body.username).toBe('ana');
        expect(res.body).not.toHaveProperty('password');
        expect(res.get('Set-Cookie')?.[0]).toMatch(/^fit-verse-token=.+HttpOnly/);
    });

    it('stores the password hashed', async () => {
        await request(app).post('/api/auth/register').send(newUser);

        const user = await User.findOne({ email: newUser.email });
        expect(user?.password).not.toBe(TEST_PASSWORD);
        expect(await user?.matchPassword(TEST_PASSWORD)).toBe(true);
    });
});

// Log in
describe('POST /api/auth/login', () => {
    it('logs in with the right password', async () => {
        const { user } = await createLoggedInUser();

        const res = await request(app)
            .post('/api/auth/login')
            .send({ email: user.email, password: TEST_PASSWORD });

        expect(res.status).toBe(201);
        expect(res.body._id).toBe(user._id.toString());
        expect(res.body).not.toHaveProperty('password');
        expect(res.get('Set-Cookie')?.[0]).toContain('fit-verse-token=');
    });

    it('refuses a wrong password and sets no cookie', async () => {
        const { user } = await createLoggedInUser();

        const res = await request(app)
            .post('/api/auth/login')
            .send({ email: user.email, password: 'wrong-password' });

        expect(res.status).toBe(400);
        expect(res.get('Set-Cookie')).toBeUndefined();
    });
});

// Log out
describe('POST /api/auth/logout', () => {
    it('clears the login cookie', async () => {
        const { cookie } = await createLoggedInUser();

        const res = await request(app).post('/api/auth/logout').set('Cookie', cookie);

        expect(res.status).toBe(200);
        // An empty value and a date in the past make the browser delete it
        expect(res.get('Set-Cookie')?.[0]).toMatch(/^fit-verse-token=;.*Expires=Thu, 01 Jan 1970/);
    });
});

// Protected route
describe('GET /api/users/profile', () => {
    it('answers 401 without a cookie', async () => {
        const res = await request(app).get('/api/users/profile');

        expect(res.status).toBe(401);
    });

    it("answers the logged-in user's profile with a cookie", async () => {
        const { user, cookie } = await createLoggedInUser();

        const res = await request(app).get('/api/users/profile').set('Cookie', cookie);

        expect(res.status).toBe(200);
        expect(res.body.username).toBe(user.username);
    });
});
