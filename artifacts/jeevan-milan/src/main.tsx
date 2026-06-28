import { createRoot } from "react-dom/client";
import { setAuthTokenGetter } from "@workspace/api-client-react";
import App from "./App";
import "./index.css";

// Configure token getter for all API requests
setAuthTokenGetter(() => {
  return localStorage.getItem("jm_token");
});

const root = document.getElementById("root");

if (root) {
  createRoot(root).render(<App />);
}
