import { createFileRoute } from "@tanstack/react-router";
import { Information } from "@/components/Information";
import { pages } from "@/lib/pages";
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: pages["contact"] + " — NeverForgetDhikr" }] }),
  component: () => <Information page="contact" />,
});
