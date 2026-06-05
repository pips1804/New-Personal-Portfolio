import express, { type Application, type Request, type Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { isAllowedOrigin } from './config/cors';
import { env } from './config/env';
import { isSupabaseConfigured } from './config/supabase';
import routes from './routes';
import { errorHandler, notFound } from './middleware/error.middleware';

const app: Application = express();

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      // Non-browser clients (health checks, curl) have no Origin header.
      if (!origin) {
        callback(null, true);
        return;
      }
      if (isAllowedOrigin(origin)) {
        callback(null, true);
        return;
      }
      console.warn(`CORS blocked origin: ${origin}`);
      callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));

app.get('/health', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      env: env.NODE_ENV,
      supabase: isSupabaseConfigured(),
      timestamp: new Date().toISOString(),
    },
  });
});

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

export default app;
