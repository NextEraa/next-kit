import React from "react";
import ReactDOM from "react-dom/client";
import "@vsforce/next-kit/styles.css";
import "./playground.css";
import { App } from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
