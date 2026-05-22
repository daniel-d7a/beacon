import { relations } from "drizzle-orm";
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { courses } from "./course-schema";
import { students } from "./student-schema";

export const tenants = pgTable("tenant", {
  id: uuid("id").defaultRandom().primaryKey(),
  companyName: text("company_name").notNull(),
  companyDescription: text("company_description"),
  subdomain: text("subdomain").unique(),
  status: text("status", { enum: ["active", "inactive"] }).default("active").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const tenantRelations = relations(tenants, ({ many }) => ({
  students: many(students),
  courses: many(courses),
}));
