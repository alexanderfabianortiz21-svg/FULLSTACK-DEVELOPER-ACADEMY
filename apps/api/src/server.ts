import { app } from './app.ts';
import { db } from './lib/db.ts';
import { env } from './lib/env.ts';
const server = app.listen(env.PORT, () => console.log(`API lista en http://localhost:${env.PORT}`));
const stop = () => server.close(() => void db.$disconnect().then(() => process.exit(0)));
process.on('SIGTERM', stop);
process.on('SIGINT', stop);
