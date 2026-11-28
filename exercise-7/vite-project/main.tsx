import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
// @ts-expect-error Vite processes CSS side-effect imports.
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);