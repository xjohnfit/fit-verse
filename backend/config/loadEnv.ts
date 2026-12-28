import dotenv from 'dotenv';

// index.ts imports this file first, so the variables are set before
// any other module reads them
dotenv.config({
    path:
        process.env.NODE_ENV === 'production'
            ? '.env.production'
            : '.env.development',
});
