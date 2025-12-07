import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  server: {
    DATABASE_URL: z.string(),
    REDIS_URL: z.string(),
    BETTER_AUTH_URL: z.string(),
  },
  runtimeEnv: process.env,
  skipValidation: false,
  emptyStringAsUndefined: true,
});

