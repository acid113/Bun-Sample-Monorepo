// TODO: Fix the better-auth url
import { createAuthClient } from "better-auth/react";
// import { env } from '@repo/env';

export const authClient = createAuthClient({
  // baseURL: env.BETTER_AUTH_URL || "http://localhost:3000",
  baseURL: "http://localhost:3000",
});

export type Session = typeof authClient.$Infer.Session;
