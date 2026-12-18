import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/auth/callback")({
  component: () => (
    <main className="page text-center" role="status">
      Finishing sign-in…
    </main>
  ),
});
