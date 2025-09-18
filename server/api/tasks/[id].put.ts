import { sql } from "drizzle-orm"
import z from "zod"
import { db } from "~~/server"
import { InsertTasksSchema, tasks } from "~~/server/db/schema"

const idParamsSchema = z.object({
  id: z.coerce.number(),
})

export default defineEventHandler(async (event) => {
  const param = await getValidatedRouterParams(event, idParamsSchema.safeParse)
  const result = await readValidatedBody(event, InsertTasksSchema.safeParse)

  if (!result.success) {
    return sendError(
      event,
      createError({
        statusCode: 422,
        statusMessage: "Invalid data",
      })
    )
  }

  const [updated] = await db
    .update(tasks)
    .set(result.data)
    .where(sql`id = ${param.data?.id}`)
    .returning()

  return updated
})
