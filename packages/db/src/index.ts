import { drizzle } from "drizzle-orm/postgres-js";
import { sql } from "drizzle-orm";
import postgres from "postgres";
// import { env } from "@repo/env";
import * as schema from "./schema";

// Create the connection
//const connectionString = env.DATABASE_URL;
const connectionString = "postgres://admin:password123@localhost:5432/cocompetencedb";
const client = postgres(connectionString);

// Create the Drizzle instance
export const db = drizzle(client, { schema });

// Export schema for use in other packages
export * from "./schema";

