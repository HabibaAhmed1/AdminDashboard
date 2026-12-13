
import { Routes, Route, Navigate } from "react-router-dom";
import "./api/axiosInterceptors";

import AdminLayout from "./components/layout/AdminLayout";
import ProtectedRoute from "./components/protectedRoute";

import Login from "./pages/login";
import Dashboard from "./pages/dashboardHome";
import ProductsList from "./pages/productsList";
import AddProduct from "./pages/addProduct";
import EditProduct from "./pages/editProduct";
import OrdersList from "./pages/ordersList";
import OrderDetails from "./pages/orderDetails";
import Users from "./pages/Users";
import CartsView from "./pages/cartsView";
import Settings from "./pages/Settings";
import NotFound from "./pages/notFound";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<ProductsList />} />
            <Route path="products/new" element={<AddProduct />} />
            <Route
              path="products/:id/edit"
              element={<EditProduct />}
            />
            <Route path="orders" element={<OrdersList />} />
            <Route path="orders/:id" element={<OrderDetails />} />
            <Route path="users" element={<Users />} />
            <Route path="carts" element={<CartsView />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={2000}
      />
    </>
  );
}

export default App;
