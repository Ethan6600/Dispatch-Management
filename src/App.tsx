import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage";

// Dispatch pages
import DispatchMainPage from "./pages/dispatch/DispatchMainPage";
import CreateDispatchPage from './pages/dispatch/CreateDispatchPage';
import DispatchLogsPage from "./pages/dispatch/DispatchLogsPage";
import ManageVehiclesPage from "./pages/dispatch/ManageVehiclesPage";
import ManageDriversPage from "./pages/dispatch/ManageDriversPage";
import CostSettingsPage from "./pages/dispatch/CostSettingsPage";

// Protected Route
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = localStorage.getItem("user");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected layout */}
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* Dispatch */}
          <Route path="/dispatch" element={<DispatchMainPage />} />
          <Route path="/dispatch/create" element={<CreateDispatchPage />} />
          <Route path="/dispatch/logs" element={<DispatchLogsPage />} />
          <Route path="/dispatch/vehicles" element={<ManageVehiclesPage />} />
          <Route path="/dispatch/drivers" element={<ManageDriversPage />} />
          <Route path="/dispatch/settings" element={<CostSettingsPage />} />

          {/* Default */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
