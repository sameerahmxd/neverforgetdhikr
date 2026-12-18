import { createFileRoute } from "@tanstack/react-router";
import { Information } from "@/components/Information";
import { pages } from "@/lib/pages";
export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: pages["about"] + " — NeverForgetDhikr" }] }),
  component: () => <Information page="about" />,
});
