import os
import json

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src"

files = {
    "main.jsx": """import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
""",
    "context/AuthContext.jsx": """import React, { createContext, useState, useContext, useEffect } from 'react';
import { FARMERS, WHOLESALERS } from '../data/mockData';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for mocked session
    const savedUser = localStorage.getItem('farmDirectUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (phone, role) => {
    let account = null;
    if (role === 'farmer') {
      account = FARMERS.find(f => f.phone === phone) || FARMERS[0];
    } else {
      account = WHOLESALERS.find(w => w.phone === phone) || WHOLESALERS[0];
    }
    setUser(account);
    localStorage.setItem('farmDirectUser', JSON.stringify(account));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('farmDirectUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
""",
    "App.jsx": """import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth, AuthProvider } from './context/AuthContext';
import Splash from './pages/auth/Splash';
import RoleSelection from './pages/auth/RoleSelection';
import Login from './pages/auth/Login';
import FarmerHome from './pages/farmer/FarmerHome';

function PrivateRoute({ children, role }) {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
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
            <Route path="/" element={<div>Wholesaler Home (Coming Soon)</div>} />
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
}

for path, content in files.items():
    full_path = os.path.join(base_dir, path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Created {path}")
