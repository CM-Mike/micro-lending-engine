import app from './app';
import dotenv from 'dotenv';

// Load environmental parameters
dotenv.config();

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`=============================================`);
    console.log(` Micro-Lending Engine Operational`);
    console.log(` Running in Mode: ${process.env.NODE_ENV || 'development'}`);
    console.log(` Listening on Port: http://localhost:${PORT}`);
    console.log(`=============================================`);
});

// Handle graceful runtime shutdown hooks (Cleans up open connection pools)
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received. Commencing graceful server shutdown...');
    server.close(() => {
        console.log('HTTP Server channels closed securely.');
    });
});