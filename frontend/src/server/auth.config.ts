import type { NextAuthConfig } from "next-auth";
import type { AppRole } from "@shopeasy/backend/types";

/**
 * Edge-safe Auth.js config. Contains NO Node-only imports (bcrypt, Prisma) so
 * it can run in middleware. The Credentials provider with its DB lookup lives
 * in the full config (src/lib/auth.ts), which spreads this.
 */
export const authConfig = {
  pages: { signIn: "/login" },
  providers: [],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    session({ session, token }) {
      if (token.id) session.user.id = token.id as string;
      if (token.role) session.user.role = token.role as AppRole;
      return session;
    },
  },
} satisfies NextAuthConfig;
