import NextAuth from "next-auth";
import { authConfig } from "@/lib/auth.config";

export const { auth: middleware } = NextAuth(authConfig);

export const config = {
  // Run on /admin/* but not /api/auth (NextAuth handles its own).
  matcher: ["/admin/:path*"],
};

export default middleware;
