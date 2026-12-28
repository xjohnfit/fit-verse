import { MongoMemoryServer } from 'mongodb-memory-server-core';
import type { TestProject } from 'vitest/node';

export default async function setup(project: TestProject) {
    // Start one database server for the whole run
    const mongo = await MongoMemoryServer.create();
    project.provide('mongoUri', mongo.getUri());

    // Vitest calls the returned function when every test is done
    return async () => {
        await mongo.stop();
    };
}

// Tells TypeScript the type of inject('mongoUri')
declare module 'vitest' {
    export interface ProvidedContext {
        mongoUri: string;
    }
}
