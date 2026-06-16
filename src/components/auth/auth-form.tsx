"use client";

import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROUTES } from "@/constants/routes";

type Mode = "login" | "register" | "forgot";

const COPY: Record<Mode, { title: string; subtitle: string; cta: string }> = {
  login: { title: "Welcome back", subtitle: "Sign in to your account", cta: "Sign in" },
  register: { title: "Create account", subtitle: "Start shopping in minutes", cta: "Create account" },
  forgot: { title: "Reset password", subtitle: "We'll email you a reset link", cta: "Send reset link" },
};

/**
 * Stage A authentication UI. Submit is a placeholder; Stage B wires these to
 * Auth.js credential sign-in / a register server action.
 */
export function AuthForm({ mode }: { mode: Mode }) {
  const copy = COPY[mode];

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.info("Authentication is wired up in the backend stage.");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">{copy.title}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{copy.subtitle}</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        {mode === "register" && (
          <div>
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" autoComplete="name" required className="mt-1.5" />
          </div>
        )}
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required className="mt-1.5" />
        </div>
        {mode !== "forgot" && (
          <div>
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              {mode === "login" && (
                <Link href={ROUTES.forgotPassword} className="text-xs text-primary hover:underline">
                  Forgot?
                </Link>
              )}
            </div>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              required
              className="mt-1.5"
            />
          </div>
        )}
        <Button type="submit" className="w-full">{copy.cta}</Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {mode === "login" ? (
          <>Don&apos;t have an account?{" "}
            <Link href={ROUTES.register} className="font-medium text-primary hover:underline">Sign up</Link>
          </>
        ) : (
          <>Already have an account?{" "}
            <Link href={ROUTES.login} className="font-medium text-primary hover:underline">Sign in</Link>
          </>
        )}
      </p>
    </div>
  );
}
