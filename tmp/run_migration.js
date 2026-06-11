const postgres = require('postgres');

async function main() {
  const url = process.env.DATABASE_URL || 'postgresql://postgres:root@localhost:5432/kursus_jepang';
  const sql = postgres(url);
  
  try {
    console.log('Applying migration sql directly...');
    await sql`ALTER TABLE "users" ADD COLUMN "access_expiration_date" timestamp;`;
    console.log('Migration SQL applied successfully!');
  } catch (err) {
    if (err.message.includes('already exists')) {
      console.log('Column access_expiration_date already exists.');
    } else {
      console.error('Failed to apply migration:', err);
    }
  } finally {
    await sql.end();
  }
}

main().catch(console.error);
