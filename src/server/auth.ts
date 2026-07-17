import { betterAuth } from "better-auth/minimal";
import { env } from "@/env";
import { db } from "./db";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { sendTransactionalEmail } from "./mailer";

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),
  secret: env.BETTER_AUTH_SECRET,
  baseUrl: env.BETTER_AUTH_URL,
  session: {
    cookieCache: {
      strategy: "compact",
      enabled: true,
      maxAge: 5 * 60, // 5 minutes
      // Note: Cookie cache improves performance but may serve stale data after user updates.
      // To force fresh data from database after updates, use:
      // await refetch({ query: { disableCookieCache: true } })
    },
  },
  emailAndPassword: {
    enabled: true,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url, token }) => {
      void sendTransactionalEmail({
        transactionalId: "cmrou1h590uut0jueiq9fzh9i",
        email: user.email,
        dataVariables: {
          resetPasswordUrl: url,
          token,
        },
      }).catch(() => {
        console.error("Password reset email delivery failed");
      });
    },
  },
  socialProviders: {
    // Enable any social providers you want to support here. You can find the list of supported providers in the documentation:
    // https://better-auth.com/docs/concepts/oauth
    // google: {
    //   enabled: true,
    //   clientId: env.GOOGLE_CLIENT_ID,
    //   clientSecret: env.GOOGLE_CLIENT_SECRET,
    //   prompt: "select_account"
    // },
    // microsoft: {
    //   enabled: true,
    //   clientId: env.MICROSOFT_CLIENT_ID,
    //   clientSecret: env.MICROSOFT_CLIENT_SECRET,
    //   prompt: "select_account"
    // }
  },
});
