import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui";
import { ROUTES } from "@/constants/routes";

export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <section className="container-app flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-bold text-content">Page not found</h1>
      <p className="mt-2 max-w-md text-muted">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Button className="mt-8" onClick={() => navigate(ROUTES.home)}>
        Back to Home
      </Button>
    </section>
  );
}
