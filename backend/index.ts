// Load environment variables FIRST: the imports below read them
import './config/loadEnv';

import http from 'http';
import app from './app';
import connectDB from './config/dbConnection';
import { io } from './config/socket.io';

const PORT: number = parseInt(process.env.PORT || '5000', 10);

// One HTTP server for both Express and Socket.IO
const server = http.createServer(app);
io.attach(server);

// Server startup with error handling
const startServer = async (): Promise<void> => {
    try {
        await connectDB();

        server.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
            console.log(`Environment: ${process.env.NODE_ENV}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
