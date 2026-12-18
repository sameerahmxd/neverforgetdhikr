import { createFileRoute } from "@tanstack/react-router";
import { Information } from "@/components/Information";
import { pages } from "@/lib/pages";
export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: pages["privacy"] + " — NeverForgetDhikr" }] }),
  component: () => <Information page="privacy" />,
});
