import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app.jsx"; // ensure src/app.jsx exists and exact casing
import "./index.css"

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
