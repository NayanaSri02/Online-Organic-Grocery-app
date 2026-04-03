import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/auth/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import AdminDashboard from "./pages/admin/AdminDashboard";
import UserDashboard from "./pages/user/UserDashboard";
import Cart from "./pages/user/Cart";
import Orders from "./pages/user/Orders";
import Payment from "./pages/user/Payment";
import Feedback from "./pages/user/Feedback";
import LiveTracking from "./pages/user/LiveTracking";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Unprotected Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected User Routes */}
        <Route path="/" element={<ProtectedRoute requiredRole="USER"><Home /></ProtectedRoute>} />
        <Route path="/user" element={<Navigate to="/" replace />} />
        <Route path="/cart" element={<ProtectedRoute requiredRole="USER"><Cart /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute requiredRole="USER"><Orders /></ProtectedRoute>} />
        <Route path="/payment" element={<ProtectedRoute requiredRole="USER"><Payment /></ProtectedRoute>} />
        <Route path="/feedback" element={<ProtectedRoute requiredRole="USER"><Feedback /></ProtectedRoute>} />
        <Route path="/tracking/:id" element={<ProtectedRoute requiredRole="USER"><LiveTracking /></ProtectedRoute>} />

        {/* Protected Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute requiredRole="ADMIN"><AdminDashboard /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
