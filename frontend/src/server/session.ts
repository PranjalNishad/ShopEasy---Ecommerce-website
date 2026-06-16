import "server-only";
import { auth } from "@/server/auth";

/** Current session user, or null. */
export async function getCurrentUser() {
  const session = await auth();
  return session?.user ?? null;
}

/** Whether the current user has the ADMIN role. */
export async function isAdmin() {
  const user = await getCurrentUser();
  return user?.role === "ADMIN";
}
