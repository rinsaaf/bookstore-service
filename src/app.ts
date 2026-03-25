import express, { Application } from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.config';
import { BookModule, AuthModule } from './modules';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/api-docs.json', (_req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.send(swaggerSpec);
});

// Health check endpoint
app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Bookstore API is running',
    timestamp: new Date().toISOString(),
  });
});

// Initialize Modules
const bookModule = new BookModule();
const authModule = new AuthModule();

// API Routes - Using modular architecture
const API_PREFIX = process.env.API_PREFIX || '/api';
app.use(`${API_PREFIX}/auth`, authModule.getRouter());
app.use(`${API_PREFIX}/books`, bookModule.getRouter());

// Error handlers (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
