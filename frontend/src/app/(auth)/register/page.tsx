import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { AUTH_PAGE_TITLES } from "@/constants/auth.data";

export const metadata: Metadata = { title: AUTH_PAGE_TITLES.register };

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
