import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx seed/seed.ts', // votre seed
  },
  datasource: {
    url: process.env.DATABASE_URL!, // process.env au lieu de env() pour éviter l'erreur si absent
  },
});
