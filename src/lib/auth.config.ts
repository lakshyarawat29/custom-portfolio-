import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe NextAuth config.
 * Used by middleware.ts. Must NOT import Prisma, bcrypt, or any Node-only code.
 * Providers are wired in lib/auth.ts.
 */
export const authConfig = {
  pages: {
    signIn: "/admin/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);
      const isAdminRoute =
        nextUrl.pathname.startsWith("/admin") &&
        nextUrl.pathname !== "/admin/login";

      if (isAdminRoute) return isLoggedIn;
      if (nextUrl.pathname === "/admin/login" && isLoggedIn) {
        return Response.redirect(new URL("/admin", nextUrl));
      }
      return true;
    },
    jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role ?? "ADMIN";
        token.id = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        (session.user as { role?: string }).role = token.role as string;
      }
      return session;
    },
  },
  providers: [],
  session: { strategy: "jwt" },
  trustHost: true,
} satisfies NextAuthConfig;
