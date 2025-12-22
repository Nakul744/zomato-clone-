import React from "react";
import { createRoot } from "react-dom/client";
import axios from "axios";
import "./index.css";
import App from "./App.jsx";

// ✅ IMPORTANT: send cookies with every request
axios.defaults.withCredentials = true;

createRoot(document.getElementById("root")).render(
  <App />
);
