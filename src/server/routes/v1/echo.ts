import { defineEventHandler, readBody } from 'h3';

export default defineEventHandler(async (event) => {
    const body = await readBody<{ message: string }>(event);

    return {
        echo: body?.message ?? 'No message provided',
        method: 'POST',
        timestamp: new Date().toISOString()
    };
});
