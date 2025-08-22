import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Context, Context_Provider } from "./context_Api/Context_item.jsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <Context_Provider>
    <BrowserRouter basename="/wallpaper" >
      <StrictMode>
        <App />
      </StrictMode>
    </BrowserRouter>
  </Context_Provider>
);
