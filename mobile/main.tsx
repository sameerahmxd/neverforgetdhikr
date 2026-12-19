import { createRoot } from "react-dom/client";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "../src/routeTree.gen";
import "../src/styles.css";

const router = createRouter({ routeTree, scrollRestoration: true });
createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
