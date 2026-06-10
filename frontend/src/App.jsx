import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth, AuthProvider } from './context/AuthContext';
import Splash from './pages/auth/Splash';
import RoleSelection from './pages/auth/RoleSelection';
import Login from './pages/auth/Login';
import FarmerHome from './pages/farmer/FarmerHome';
import ListCrop from './pages/farmer/ListCrop';
import WholesalerHome from './pages/wholesaler/WholesalerHome';
import WholesalerMarketplace from './pages/wholesaler/WholesalerMarketplace';
import BuyRequest from './pages/wholesaler/BuyRequest';
import Chat from './pages/shared/Chat';

function PrivateRoute({ children, role }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-green-deep flex items-center justify-center text-white">Loading...</div>;
  if (!user) return <Navigate to="/" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/role" element={<RoleSelection />} />
      <Route path="/login" element={<Login />} />
      
      {/* Farmer Routes */}
      <Route path="/farmer/*" element={
        <PrivateRoute role="farmer">
          <Routes>
            <Route path="/" element={<FarmerHome />} />
            <Route path="/list-crop" element={<ListCrop />} />
          </Routes>
        </PrivateRoute>
      } />
      
      {/* Wholesaler Routes */}
      <Route path="/wholesaler/*" element={
        <PrivateRoute role="wholesaler">
          <Routes>
            <Route path="/" element={<WholesalerHome />} />
            <Route path="/marketplace" element={<WholesalerMarketplace />} />
            <Route path="/buy-request/:id" element={<BuyRequest />} />
            <Route path="/chat/:id" element={<Chat />} />
          </Routes>
        </PrivateRoute>
      } />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
