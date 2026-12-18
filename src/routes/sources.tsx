import { createFileRoute } from "@tanstack/react-router";
import { Information } from "@/components/Information";
import { pages } from "@/lib/pages";
export const Route = createFileRoute("/sources")({
  head: () => ({ meta: [{ title: pages["sources"] + " — NeverForgetDhikr" }] }),
  component: () => <Information page="sources" />,
});
