import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  windowCount: text("window_count").notNull(),
  message: text("message").notNull().default(""),
});

export const insertBookingSchema = createInsertSchema(bookings).omit({ id: true }).extend({
  name: z.string().min(2, "Namn måste ha minst 2 tecken"),
  email: z.string().email("Ogiltig e-postadress"),
  phone: z.string().min(6, "Ange ett giltigt telefonnummer"),
  address: z.string().min(4, "Ange din adress"),
  windowCount: z.string().min(1, "Välj antal fönster"),
  message: z.string().optional().default(""),
});

export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;
