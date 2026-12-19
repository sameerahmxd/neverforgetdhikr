import { installDevice } from "./device";
import { createRoot } from "react-dom/client";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "../src/routeTree.gen";
import "../src/styles.css";

const router = createRouter({ routeTree, scrollRestoration: true });
installDevice(() => void router.navigate({ to: "/", replace: true }));
createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
