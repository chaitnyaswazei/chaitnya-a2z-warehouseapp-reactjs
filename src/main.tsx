import { createRoot } from "react-dom/client";
import App from "./App";
import RootProviders from "./root";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <RootProviders>
    <App />
  </RootProviders>,
);
