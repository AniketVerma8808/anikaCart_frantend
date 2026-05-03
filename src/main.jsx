import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
// import { Provider } from "react-redux";
// import { store } from "./store/store";
import { AuthProvider } from "./context/AuthContext";
import App from "./App";
import "./index.css";
import { ShopProvider } from "./context/ShopContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <Provider store={store}> */}
    <AuthProvider>
      <ShopProvider>
        <Router>
          <App />
        </Router>
      </ShopProvider>
    </AuthProvider>
    {/* </Provider> */}
  </StrictMode>,
);
