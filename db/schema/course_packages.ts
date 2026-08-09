import { boolean, index, integer, jsonb, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";

export const coursePackages = pgTable("course_packages", {
  id: uuid("id").defaultRandom().primaryKey(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const packageFeatures = pgTable("package_features", {
  id: uuid("id").defaultRandom().primaryKey(),
  packageId: uuid("package_id").references(() => coursePackages.id, { onDelete: "cascade" }).notNull(),
  feature: text("feature").notNull(),
  enabled: boolean("enabled").default(false).notNull(),
  dailyLimit: integer("daily_limit"),
  inputTokenLimit: integer("input_token_limit"),
  outputTokenLimit: integer("output_token_limit"),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
}, (table) => ({ packageFeatureUnique: unique().on(table.packageId, table.feature) }));

export const userPackageAssignments = pgTable("user_package_assignments", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  packageId: uuid("package_id").references(() => coursePackages.id, { onDelete: "restrict" }).notNull(),
  startsAt: timestamp("starts_at").defaultNow().notNull(),
  expiresAt: timestamp("expires_at"),
  source: text("source").default("manual").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({ userValidityIndex: index("idx_user_package_validity").on(table.userId, table.expiresAt) }));
