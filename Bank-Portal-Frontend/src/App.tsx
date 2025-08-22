import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "react-toastify/dist/ReactToastify.css";
import "./App.css"; // Make sure CSS is imported
import { ToastContainer } from "react-toastify";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthProvider";
import AuthPage from "./components/AuthPage";
import DashboardLayout from "./components/DashboardLayout";
import DashboardHome from "./components/DashboardHome";
import CreateAccount from "./components/CreateAccount";
import TransferFunds from "./components/TransferFunds";
import TransactionHistory from "./components/TransactionHistory";
import ProtectedRoute from "./components/ProtectedRoute";
import ShowAccounts from "./components/ShowAccounts";

function App() {
  return (
    <AuthProvider>
      <div className="app-container">
        <BrowserRouter>
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route
              path="/dashboard/*"
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="home" element={<DashboardHome />} />
              <Route path="create-account" element={<CreateAccount />} />
              <Route path="fetch-accounts" element={<ShowAccounts />} />
              <Route path="transfer-funds" element={<TransferFunds />} />
              <Route path="transactions" element={<TransactionHistory />} />
            </Route>
            <Route path="*" element={<AuthPage />} />
          </Routes>
        </BrowserRouter>
        <ToastContainer position="top-right" autoClose={2000} />
      </div>
    </AuthProvider>
  );
}

export default App;
