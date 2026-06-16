import { QueryProvider } from "./query-provider";
import { Toaster } from "@/components/ui/sonner";

/** Aggregates all global providers mounted once in the root layout. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      {children}
      <Toaster richColors position="top-center" />
    </QueryProvider>
  );
}
