import React from "react";
import { Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

// Import các trang
import Login from "../components/Login";
import Signup from "../components/Signup";
import Statistics from "../components/Statistics";
import CategoryManagement from "../components/CategoryManagement";
import ProductManagement from "../components/ProductManagement";
import Home from "../components/Home";

const routes = [
  {
    path: "/",
    element: <Navigate to="/login" replace />, 
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/statistics",
    element: (
      <ProtectedRoute>
        <Statistics />
      </ProtectedRoute>
    ),
  },
  {
    path: "/categoryManagement",
    element: (
      <ProtectedRoute>
        <CategoryManagement />
      </ProtectedRoute>
    ),
  },
  {
    path: "/productManagement",
    element: (
      <ProtectedRoute>
        <ProductManagement />
      </ProtectedRoute>
    ),
  },
];

export default routes;
