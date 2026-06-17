"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ERROR_PAGE } from "@/constants/errors.data";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container-app flex min-h-dvh flex-col items-center justify-center text-center">
      <h1 className="text-2xl font-bold">{ERROR_PAGE.title}</h1>
      <p className="mt-2 max-w-md text-muted-foreground">{ERROR_PAGE.description}</p>
      <Button className="mt-8" onClick={reset}>
        {ERROR_PAGE.cta}
      </Button>
    </main>
  );
}
