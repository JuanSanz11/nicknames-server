import { uuid, pgTable, varchar } from "drizzle-orm/pg-core";

export const nicknames = pgTable("nicknames", {
  id: uuid().primaryKey().defaultRandom(),
  nicknames: varchar({ length: 255 }).notNull(),
});