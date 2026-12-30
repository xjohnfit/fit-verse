// 'offline' is a request that never reaches the server
type Reply = { status?: number; body: unknown } | 'offline';

type ApiCall = { route: string; body: any };

// Requests no test planned for. setupTests.ts fails the test if there are any.
export const unexpectedCalls: string[] = [];

// Answers fetch from a list of routes, such as 'POST /auth/login'.
// Returns every request the app made, so a test can check what was sent.
export function mockApi(routes: Record<string, Reply>) {
    const calls: ApiCall[] = [];

    globalThis.fetch = jest.fn(async (input: RequestInfo | URL) => {
        // RTK Query always passes a Request object
        const request = input as Request;
        const path = new URL(request.url).pathname.replace('/api', '');
        const route = `${request.method} ${path}`;
        const text = await request.text();
        calls.push({ route, body: text ? JSON.parse(text) : undefined });

        // A route the test didn't list is an error
        const reply = routes[route];
        if (!reply) {
            unexpectedCalls.push(route);
            throw new Error(`No mock reply for ${route}`);
        }

        // What React Native's fetch does without a connection
        if (reply === 'offline') throw new TypeError('Network request failed');

        return new Response(JSON.stringify(reply.body), {
            status: reply.status ?? 200,
            headers: { 'Content-Type': 'application/json' },
        });
    });

    return calls;
}
