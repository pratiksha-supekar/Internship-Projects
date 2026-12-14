
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { FavoritesProvider } from "./context/FavoritesContext";
import "./css/style.css";
import "./css/Responsive.css";
ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <BrowserRouter>
            <FavoritesProvider>
                <App />
            </FavoritesProvider>
        </BrowserRouter>
    </React.StrictMode>
);
