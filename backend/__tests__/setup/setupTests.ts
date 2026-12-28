import mongoose from 'mongoose';
import { afterAll, afterEach, beforeAll, inject, vi } from 'vitest';

// Never call the real services
vi.mock('cloudinary', () => ({
    v2: {
        config: vi.fn(),
        uploader: { upload: vi.fn(), destroy: vi.fn() },
    },
}));
vi.mock('../../utils/pushNotifications', () => ({
    sendPushNotification: vi.fn(),
}));

// Test files run at the same time, so each one gets its own database
beforeAll(async () => {
    await mongoose.connect(inject('mongoUri'), {
        dbName: `test-${crypto.randomUUID()}`,
    });
});

// Block every fetch call (FatSecret uses it)
beforeAll(() => {
    vi.stubGlobal('fetch', () => {
        throw new Error('Tests must not call the network: mock fetch');
    });
});

// Empty every collection, so no test depends on another
afterEach(async () => {
    const collections = Object.values(mongoose.connection.collections);
    await Promise.all(collections.map((c) => c.deleteMany({})));
});

// Clean up this file's database
afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
});
