import { pgTable, text, timestamp, uuid, jsonb } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name"),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  gender: text("gender"),
  passwordHash: text("password_hash").notNull(),
  role: text("role").default("user").notNull(),
  activeSessionId: text("active_session_id"),
  allowedMenus: jsonb("allowed_menus").$type<string[]>().default([]).notNull(),
  studentPermissions: jsonb("student_permissions").$type<{ aiTutor: boolean }>().default({ aiTutor: false }).notNull(),
  accessExpirationDate: timestamp("access_expiration_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
