import { createFileRoute } from "@tanstack/react-router";
import { Information } from "@/components/Information";
import { pages } from "@/lib/pages";
export const Route = createFileRoute("/disclaimer")({
  head: () => ({ meta: [{ title: pages["disclaimer"] + " — NeverForgetDhikr" }] }),
  component: () => <Information page="disclaimer" />,
});
