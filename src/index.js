import React from "react";
import ReactDOM from "react-dom/client"; // لاحظ /client
import App from "./App";
import { CartProvider } from "./context/CartContext";
import { AppProvider } from "./context/AppContext";
import "bootstrap/dist/css/bootstrap.min.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <AppProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </AppProvider>
);
