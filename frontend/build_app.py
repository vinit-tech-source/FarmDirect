import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src"
app_path = os.path.join(base_dir, "App.jsx")

content = """import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth, AuthProvider } from './context/AuthContext';
import Splash from './pages/auth/Splash';
import RoleSelection from './pages/auth/RoleSelection';
import Login from './pages/auth/Login';
import FarmerHome from './pages/farmer/FarmerHome';
import WholesalerHome from './pages/wholesaler/WholesalerHome';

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
          </Routes>
        </PrivateRoute>
      } />
      
      {/* Wholesaler Routes */}
      <Route path="/wholesaler/*" element={
        <PrivateRoute role="wholesaler">
          <Routes>
            <Route path="/" element={<WholesalerHome />} />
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
"""

with open(app_path, "w", encoding="utf-8") as f:
    f.write(content)

print("App.jsx updated.")
