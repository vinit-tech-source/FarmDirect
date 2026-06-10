import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('farmDirectUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (phone, role, otp) => {
    try {
      // Proxy maps /api to http://localhost:8000
      const res = await axios.post('/api/auth/verify-otp', {
        phone, role, otp
      });
      
      const accountData = {
        id: res.data.user_id,
        phone,
        role: res.data.role,
        token: res.data.token,
        name: res.data.name || "Test User",
        city: "Nashik", // Mocked for UI purposes until profile setup is done
        farmName: "Agro Farm",
        totalEarned: 0
      };
      
      setUser(accountData);
      localStorage.setItem('farmDirectUser', JSON.stringify(accountData));
      return true;
    } catch (err) {
      console.error("Login failed:", err);
      return false;
    }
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
