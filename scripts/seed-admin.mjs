import postgres from "postgres";
import bcrypt from "bcryptjs";

const connectionString = process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang";

async function main() {
  console.log("Connecting to database...");
  const sql = postgres(connectionString);

  try {
    const adminEmail = "admin@imammgkacademy.com";
    const adminName = "Admin Utama";
    const adminPassword = "adminpassword123";

    console.log(`Hashing password for ${adminEmail}...`);
    const passwordHash = await bcrypt.hash(adminPassword, 10);

    console.log(`Checking if admin user ${adminEmail} already exists...`);
    const existing = await sql`
      SELECT id FROM users WHERE email = ${adminEmail} LIMIT 1
    `;

    if (existing.length > 0) {
      console.log("Admin user already exists. Updating details and promoting to 'admin' role...");
      await sql`
        UPDATE users
        SET name = ${adminName}, password_hash = ${passwordHash}, role = 'admin'
        WHERE email = ${adminEmail}
      `;
      console.log("Admin user updated successfully!");
    } else {
      console.log("Admin user does not exist. Creating new admin user...");
      await sql`
        INSERT INTO users (id, name, email, password_hash, role, created_at)
        VALUES (
          gen_random_uuid(),
          ${adminName},
          ${adminEmail},
          ${passwordHash},
          'admin',
          NOW()
        )
      `;
      console.log("Admin user created successfully!");
    }

    console.log("\nCredentials:");
    console.log(`Email: ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);
    console.log("Role: admin");
    console.log("\nSeeding finished successfully!");
  } catch (err) {
    console.error("Seeding admin failed:", err);
    process.exit(1);
  } finally {
    await sql.end();
  }
}

main();
