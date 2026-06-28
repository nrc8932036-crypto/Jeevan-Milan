import { pgTable, text, boolean, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const genderEnum = pgEnum("gender", ["male", "female", "other"]);

export const usersTable = pgTable("users", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  gender: genderEnum("gender").notNull(),
  dateOfBirth: text("date_of_birth"),
  phone: text("phone"),
  bio: text("bio"),
  religion: text("religion"),
  caste: text("caste"),
  city: text("city"),
  state: text("state"),
  country: text("country"),
  height: text("height"),
  education: text("education"),
  occupation: text("occupation"),
  annualIncome: text("annual_income"),
  maritalStatus: text("marital_status"),
  diet: text("diet"),
  profilePhoto: text("profile_photo"),
  isEmailVerified: boolean("is_email_verified").notNull().default(false),
  isPremium: boolean("is_premium").notNull().default(false),
  isAdmin: boolean("is_admin").notNull().default(false),
  emailVerifyToken: text("email_verify_token"),
  passwordResetToken: text("password_reset_token"),
  passwordResetExpiry: timestamp("password_reset_expiry"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(usersTable).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const selectUserSchema = createSelectSchema(usersTable);

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof usersTable.$inferSelect;
