import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const buyers = sqliteTable("buyers", {
	id: text("id").primaryKey().notNull(),
	fullName: text("full_name").notNull(),
	email: text("email"),
	phone: text("phone").notNull(),
	city: text("city").notNull(),
	propertyType: text("property_type").notNull(),
	bhk: text("bhk"),
	purpose: text("purpose").notNull(),
	budgetMin: integer("budget_min"),
	budgetMax: integer("budget_max"),
	timeline: text("timeline").notNull(),
	source: text("source").notNull(),
	status: text("status").notNull(),
	notes: text("notes"),
	tags: text("tags"),
	ownerId: text("owner_id").notNull(),
	updatedAt: integer("updated_at").notNull(),
});

export const buyerHistory = sqliteTable("buyer_history", {
	id: text("id").primaryKey().notNull(),
	buyerId: text("buyer_id").notNull(),
	changedBy: text("changed_by").notNull(),
	changedAt: integer("changed_at").notNull(),
	diff: text("diff").notNull(),
});
