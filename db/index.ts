import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang";

// For long-running servers and local development, we configure a single client instance
export const dbClient = postgres(connectionString, { prepare: false });
export const db = drizzle(dbClient, { schema });
