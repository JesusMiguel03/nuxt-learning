import { int, integer, sqliteTable, text } from "drizzle-orm/sqlite-core"
import { createInsertSchema } from "drizzle-zod"

export const tasks = sqliteTable("tasks_table", {
  id: int().primaryKey({ autoIncrement: true }),
  description: text().notNull(),
  done: integer({ mode: "boolean" }).default(false),
})

export const InsertTasksSchema = createInsertSchema(tasks, {
  description: (field) => field.min(1).max(500),
}).omit({
  done: true,
  id: true,
})
