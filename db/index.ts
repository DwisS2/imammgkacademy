import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString =
  process.env.DATABASE_URL ||
  "postgresql://postgres:root@localhost:5432/kursus_jepang";

const globalForDb = globalThis as typeof globalThis & {
  kursusJepangDbClient?: ReturnType<typeof postgres>;
};

// Turbopack reloads server modules during development. Keep the pool on globalThis
// so a reload does not leave another set of PostgreSQL connections behind.
export const dbClient =
  globalForDb.kursusJepangDbClient ??
  postgres(connectionString, {
    prepare: false,
    max: process.env.NODE_ENV === "development" ? 5 : 10,
    idle_timeout: 20,
    connect_timeout: 10,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.kursusJepangDbClient = dbClient;
}

export const db = drizzle(dbClient, { schema });
