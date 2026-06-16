"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerUser } from "@/server/actions/auth";
import { ROUTES } from "@/constants/routes";

/** Only allow same-origin relative paths as a post-login redirect target. */
function safeCallbackUrl(raw: string | null): string {
  if (!raw) return ROUTES.home;
  // Must be a root-relative path and not a protocol-relative ("//host") URL.
  if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
  return ROUTES.home;
}

type Mode = "login" | "register" | "forgot";

const COPY: Record<Mode, { title: string; subtitle: string; cta: string }> = {
  login: { title: "Welcome back", subtitle: "Sign in to your account", cta: "Sign in" },
  register: { title: "Create account", subtitle: "Start shopping in minutes", cta: "Create account" },
  forgot: { title: "Reset password", subtitle: "We'll email you a reset link", cta: "Send reset link" },
};

const emailEnabled = process.env.NEXT_PUBLIC_AUTH_EMAIL_ENABLED === "true";

export function AuthForm({ mode }: { mode: Mode }) {
  const copy = COPY[mode];
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const callbackUrl = () =>
    safeCallbackUrl(
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("callbackUrl")
        : null,
    );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const name = String(form.get("name") ?? "");

    setPending(true);
    try {
      if (mode === "forgot") {
        toast[emailEnabled ? "success" : "info"](
          emailEnabled
            ? "If that email exists, a reset link is on its way."
            : "Password reset email is disabled in this environment.",
        );
        return;
      }

      if (mode === "register") {
        const res = await registerUser({ name, email, password });
        if (res.error) {
          toast.error(res.error);
          return;
        }
        toast.success("Account created — signing you in…");
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        toast.error("Invalid email or password");
        return;
      }
      router.push(callbackUrl());
      router.refresh();
    } finally {
      setPending(false);
    }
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
            <div className="relative mt-1.5">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                required
                minLength={mode === "register" ? 8 : undefined}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>
        )}
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Please wait…" : copy.cta}
        </Button>
      </form>

      {mode === "login" && (
        <p className="mt-4 rounded-lg bg-muted/60 p-3 text-center text-xs text-muted-foreground">
          Demo: <span className="font-medium">user@shopeasy.com</span> / user1234
        </p>
      )}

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
