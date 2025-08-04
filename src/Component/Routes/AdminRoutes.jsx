import React from "react";
import { Route } from "react-router-dom";
import DashBoard from "../Admin/DashBoard";
import ListOrder from "../Admin/ListOrder";
import ListProduct from "../Admin/ListProduct";
import ListUser from "../Admin/ListUser";
import NewProduct from "../Admin/NewProduct";
import ProcessOrder from "../Admin/ProcessOrder";
import ProductReview from "../Admin/ProductReview";
import UpdateProduct from "../Admin/UpdateProduct";
import UpdateUserAdmin from "../Admin/UpdateUserAdmin";
import UploadImages from "../Admin/UploadImages";
import ProtectedRoute from "../auth/ProtectedRoute";
import UpdateUser from "../user/UpdateUser";

function AdminRoutes() {
  return (
    <>
      <Route
        path="/admin/dashboard"
        element={<ProtectedRoute admin={true}><DashBoard /></ProtectedRoute>}
      />
      <Route
        path="/admin/products"
        element={<ProtectedRoute admin={true}><ListProduct /></ProtectedRoute>}
      />
      <Route
        path="/admin/product/new"
        element={<ProtectedRoute admin={true}><NewProduct /></ProtectedRoute>}
      />
      <Route
        path="/admin/product/:id"
        element={<ProtectedRoute admin={true}><UpdateProduct /></ProtectedRoute>}
      />
      <Route
        path="/admin/product/:id/upload_images"
        element={<ProtectedRoute admin={true}><UploadImages /></ProtectedRoute>}
      />
      <Route
        path="/admin/orders"
        element={<ProtectedRoute admin={true}><ListOrder /></ProtectedRoute>}
      />
       <Route
        path="/admin/user"
        element={<ProtectedRoute admin={true}><ListUser /></ProtectedRoute>}
      />
        <Route
        path="/admin/orders/:id"
        element={<ProtectedRoute admin={true}><ProcessOrder /></ProtectedRoute>}
      />
       <Route
        path="/admin/users/:id"
        element={<ProtectedRoute admin={true}><UpdateUserAdmin /></ProtectedRoute>}
      />

       <Route
        path="/admin/reviews"
        element={<ProtectedRoute admin={true}><ProductReview /></ProtectedRoute>}
      />
    </>
  );
}

export default AdminRoutes;
