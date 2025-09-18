import { eq, sql } from "drizzle-orm"
import { z } from "zod"
import { db } from "~~/server"
import { tasks } from "~~/server/db/schema"

const idParamsSchema = z.object({
  id: z.coerce.number(),
})

export default defineEventHandler(async (event) => {
  const result = await getValidatedRouterParams(event, idParamsSchema.safeParse)

  if (!result.success) {
    return sendError(
      event,
      createError({
        statusCode: 422,
        statusMessage: "Invalid id",
      })
    )
  }

  const task = await db.delete(tasks).where(eq(tasks.id, result.data.id)).run()

  return task
})
