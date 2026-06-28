import { pgTable, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const successStoriesTable = pgTable("success_stories", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  groomName: text("groom_name").notNull(),
  brideName: text("bride_name").notNull(),
  marriageYear: integer("marriage_year").notNull(),
  story: text("story").notNull(),
  photoUrl: text("photo_url").notNull(),
  city: text("city"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertSuccessStorySchema = createInsertSchema(successStoriesTable).omit({
  id: true,
  createdAt: true,
});

export type InsertSuccessStory = z.infer<typeof insertSuccessStorySchema>;
export type SuccessStory = typeof successStoriesTable.$inferSelect;
