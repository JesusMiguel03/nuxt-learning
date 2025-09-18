import { createClient } from "@libsql/client"
import "dotenv/config"
import { drizzle } from "drizzle-orm/libsql"
import * as schema from "./db/schema"

const config = useRuntimeConfig()

if (!config.dbFileName) {
  throw new Error("File name is missing")
}

const client = createClient({
  url: config.dbFileName,
})

export const db = drizzle(client, {
  schema,
})
