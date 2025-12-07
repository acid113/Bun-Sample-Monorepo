import { defineConfig } from "drizzle-kit";
import { env } from "@repo/env";

export default defineConfig({
  schema: "./src/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    //url: env.DATABASE_URL,
    url: "postgres://admin:password123@localhost:5432/cocompetencedb",
    // host: "db",
    // port: 5432,
    // user: "admin",
    // password: "password123",
    // database: "cocompetencedb",
    
  },
});

