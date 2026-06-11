const postgres = require('postgres');

async function main() {
  const url = process.env.DATABASE_URL || 'postgresql://postgres:root@localhost:5432/kursus_jepang';
  console.log('Testing connection to:', url);
  
  const adminUrl = 'postgresql://postgres:root@localhost:5432/postgres';
  const adminSql = postgres(adminUrl);
  
  try {
    const dbs = await adminSql`SELECT datname FROM pg_database`;
    console.log('Databases found on server:', dbs.map(d => d.datname));
  } catch (err) {
    console.error('Failed to query admin database:', err);
  } finally {
    await adminSql.end();
  }

  const sql = postgres(url);
  try {
    const result = await sql`SELECT 1 as connected`;
    console.log('Successfully connected to target database! Result:', result);
  } catch (err) {
    console.error('Failed to connect to target database:', err);
  } finally {
    await sql.end();
  }
}

main().catch(console.error);
