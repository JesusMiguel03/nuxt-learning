import { db } from ".."
import { tasks } from "../db/schema"

export default defineEventHandler(async () => {
  const data = await db.select().from(tasks)
  return data
})
