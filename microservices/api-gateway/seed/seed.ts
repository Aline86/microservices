import { PrismaClient } from '../prisma/generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

function parseEmbedding(raw: string): number[] {
  return JSON.parse(raw); // le vecteur est stocké comme string dans le CSV
}

async function main() {
  const csvPath = path.join(__dirname, 'movie_dataset.csv');
  const content = fs.readFileSync(csvPath, 'utf-8');
  const rows = parse(content, {
    columns: true,
    skip_empty_lines: true,
    bom: true,
  });

  console.log(`📦 ${rows.length} films à insérer...`);

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const embedding = parseEmbedding(row.embedding);

    // Prisma ne supporte pas vector nativement → raw query pour l'embedding
    await prisma.$executeRaw`
        INSERT INTO "MovieVector" (title, tags, embedding)
        VALUES (
            ${row.title},
            ${row.tags},
            ${`[${embedding.join(',')}]`}::vector
        )
        ON CONFLICT (title) DO UPDATE SET
            tags = EXCLUDED.tags,
         
            embedding = EXCLUDED.embedding
        `;

    if (i % 500 === 0) console.log(`  → ${i}/${rows.length} insérés...`);
  }

  console.log('✅ Seed terminé !');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
