import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { NOT_FOUND } from "@/constants/errors.data";

export default function NotFound() {
  return (
    <main className="container-app flex min-h-dvh flex-col items-center justify-center text-center">
      <p className="text-6xl font-bold text-primary">{NOT_FOUND.code}</p>
      <h1 className="mt-4 text-2xl font-bold">{NOT_FOUND.title}</h1>
      <p className="mt-2 max-w-md text-muted-foreground">{NOT_FOUND.description}</p>
      <Button asChild className="mt-8">
        <Link href={ROUTES.home}>{NOT_FOUND.cta}</Link>
      </Button>
    </main>
  );
}
