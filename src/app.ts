import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import creditRoutes from './routes/creditRoutes';

const app: Application = express();

// 1. Mount Global Middleware Layers
app.use(cors());
app.use(express.json()); // Parses incoming application/json payloads

// 2. Base Health Check Route (Essential for production infrastructure checks)
app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'UP', timestamp: new Date().toISOString() });
});

// 3. Mount Modular Core Routing Modules
app.use('/api/v1', creditRoutes);

// 4. Fallback Global 404 Route handler
app.use((req: Request, res: Response) => {
    res.status(404).json({ error: `Resource not found on path: ${req.originalUrl}` });
});

export default app;