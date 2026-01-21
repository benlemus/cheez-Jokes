import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import AppHook from "./AppHook";
import registerServiceWorker from "./registerServiceWorker";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
    <AppHook />
  </React.StrictMode>,
);
registerServiceWorker();
