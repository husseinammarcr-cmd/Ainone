import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import healthRouter from './routes/health';
import { errorHandler } from './middlewares/errorHandler';
import { notFound } from './middlewares/notFound';

const app = express();

app.disable('x-powered-by');

const isProduction = process.env.NODE_ENV === 'production';
const corsOrigins = process.env.CORS_ORIGIN?.split(',').map((origin) => origin.trim()).filter(Boolean);

app.use(
  cors(
    isProduction && corsOrigins?.length
      ? {
          origin: corsOrigins,
          credentials: true,
        }
      : {
          origin: true,
          credentials: true,
        },
  ),
);

app.use(helmet());
app.use(express.json({ limit: '1mb' }));

app.use('/', healthRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
