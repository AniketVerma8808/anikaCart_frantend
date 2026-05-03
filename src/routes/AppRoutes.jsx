import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
// import Checkout from "../pages/Checkout";
// import Profile from "../pages/Profile";
import Wishlist from "../pages/Wishlist";
// import Orders from "../pages/Orders";
// import NotFound from "../pages/NotFound";

import AuthRoutes from "./AuthRoutes";
import ProductPage from "../pages/ProductPage";
import CartPage from "../pages/CartPage";
// import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/product/:id" element={<ProductPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/wishlist" element={<Wishlist />} />
      {/*

      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      <Route
        path="/orders"
        element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        }
      /> */}

      {/* Auth */}
      <Route path="/auth/*" element={<AuthRoutes />} />

      {/* <Route path="*" element={<NotFound />} /> */}
    </Routes>
  );
};

export default AppRoutes;
