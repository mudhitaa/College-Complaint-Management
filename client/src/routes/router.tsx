
import { createBrowserRouter, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";

import StudentDashboard from "../pages/student/StudentDashboard";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AccountSettings from "../pages/account/AccountSettings";
import PublicRoute from "../components/auth/PublicRoute";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import DashboardLayout from "../components/layout/dashboard/DashboardLayout";
import { ROUTES } from "./paths";

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <Navigate to={ROUTES.LOGIN} replace />,
  },

  // Public routes
  {
    element: <PublicRoute />,
    children: [
      {
        path: ROUTES.LOGIN,
        element: <Login />,
      },
      {
        path: ROUTES.REGISTER,
        element: <Register />,
      },
      {
        path: ROUTES.FORGOT_PASSWORD,
        element: <ForgotPassword />,
      },
    ],
  },

  // Student-only routes
  {
    element: <ProtectedRoute allowedRoles={["student"]} />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: ROUTES.STUDENT,
            element: <StudentDashboard />,
          },
         {
            path: `${ROUTES.STUDENT}/settings`,
            element: <AccountSettings />,
          }, 
        ],
      },
    ],
  },

  // Admin-only routes
  {
    element: <ProtectedRoute allowedRoles={["admin"]} />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: ROUTES.ADMIN,
            element: <AdminDashboard />,
          },
          {
            path: `${ROUTES.ADMIN}/settings`,
            element: <AccountSettings />,
          },
        ],
      },
    ],
  },
]);
