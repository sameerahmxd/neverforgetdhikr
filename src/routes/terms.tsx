import { createFileRoute } from "@tanstack/react-router";
import { Information } from "@/components/Information";
import { pages } from "@/lib/pages";
export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: pages["terms"] + " — NeverForgetDhikr" }] }),
  component: () => <Information page="terms" />,
});
