import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Import Bootstrap JS for interactive components (navbar collapse)
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
