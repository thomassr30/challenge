import { app } from './app.ts';
import { env } from './config/env.ts';

app.listen(env.port, (error) => {
  if (error) throw error;
  console.log(`API disponible en http://localhost:${env.port}/api/posts`);
});