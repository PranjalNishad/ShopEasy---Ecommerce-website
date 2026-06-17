import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { AUTH_PAGE_TITLES } from "@/constants/auth.data";

export const metadata: Metadata = { title: AUTH_PAGE_TITLES.login };

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
