import { createFileRoute } from "@tanstack/react-router";
import { Information } from "@/components/Information";
import { pages } from "@/lib/pages";
export const Route = createFileRoute("/delete-account")({
  head: () => ({ meta: [{ title: pages["delete-account"] + " — NeverForgetDhikr" }] }),
  component: () => <Information page="delete-account" />,
});
