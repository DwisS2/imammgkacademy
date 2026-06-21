import { pgTable, text, jsonb, timestamp, uuid, unique } from "drizzle-orm/pg-core";
import { theoryItems } from "./theory_items";
import { users } from "./users";

export const theoryOverrides = pgTable("theory_overrides", {
  id: uuid("id").defaultRandom().primaryKey(),
  itemId: text("item_id").references(() => theoryItems.id, { onDelete: "cascade" }).notNull(),
  updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
  // partial field overrides merged on top of the original item at serve time
  fields: jsonb("fields").notNull().default({}),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => ({
  unq: unique().on(t.itemId),
}));
