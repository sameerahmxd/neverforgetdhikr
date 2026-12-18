import { createFileRoute } from "@tanstack/react-router";
import { Information } from "@/components/Information";
import { pages } from "@/lib/pages";
export const Route = createFileRoute("/credits")({
  head: () => ({ meta: [{ title: pages["credits"] + " — NeverForgetDhikr" }] }),
  component: () => <Information page="credits" />,
});
