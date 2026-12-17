import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.ts';
import { errorHandler, notFound } from './middlewares/errors.ts';
import { postsRouter } from './posts/posts.routes.ts';

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigins }));
app.use(express.json());

app.use('/api/posts', postsRouter);

app.use(notFound);
app.use(errorHandler);