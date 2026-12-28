import request from 'supertest';
import { describe, expect, it } from 'vitest';
import app from '../app';

describe('GET /api/health', () => {
    it('answers 200 with the health page', async () => {
        const res = await request(app).get('/api/health');

        expect(res.status).toBe(200);
        expect(res.type).toBe('text/html');
        expect(res.text).toContain('Health Check');
    });
});
