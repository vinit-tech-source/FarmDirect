import os

base_dir = r"c:\Users\Vinit Shinde\OneDrive\Desktop\TrueFarm\frontend\src"

files = {
    "context/AuthContext.jsx": """import React, { createContext, useState, useContext, useEffect } from 'react';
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
"""
}

for path, content in files.items():
    full_path = os.path.join(base_dir, path)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)

# Update Login.jsx to use async login
login_path = os.path.join(base_dir, "pages/auth/Login.jsx")
with open(login_path, "r", encoding="utf-8") as f:
    login_code = f.read()

login_code = login_code.replace(
"""  const handleVerify = (e) => {
    e.preventDefault();
    if(otp === '1234') {
      login(phone, role);
      navigate(`/${role}`);
    } else {
      alert("Invalid OTP! Try 1234");
    }
  };""",
"""  const handleVerify = async (e) => {
    e.preventDefault();
    const success = await login(phone, role, otp);
    if(success) {
      navigate(`/${role}`);
    } else {
      alert("Invalid OTP! Try 1234");
    }
  };"""
)

with open(login_path, "w", encoding="utf-8") as f:
    f.write(login_code)

print("Updated AuthContext and Login to use live backend!")
