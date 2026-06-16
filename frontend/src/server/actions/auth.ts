"use server";

import bcrypt from "bcryptjs";
import { db } from "@shopeasy/backend/db";
import { registerSchema } from "@shopeasy/backend/validators/auth";

export interface ActionResult {
  success?: boolean;
  error?: string;
}

/** Register a new USER account with a bcrypt-hashed password. */
export async function registerUser(input: unknown): Promise<ActionResult> {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  const { name, email, password } = parsed.data;

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "An account with this email already exists" };
  }

  const hashed = await bcrypt.hash(password, 10);
  await db.user.create({
    data: { name, email, password: hashed },
  });

  return { success: true };
}
