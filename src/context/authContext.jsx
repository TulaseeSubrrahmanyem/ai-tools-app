import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);

  // Load token from localStorage
  useEffect(() => {
    const savedToken = localStorage.getItem("authToken");
    if (savedToken) setToken(savedToken);
  }, []);

  // Login (fake demo login)
  const login = (email, password) => {
    if (email && password) {
      const fakeToken = "demo-token"; // 🔑 replace with API response later
      localStorage.setItem("authToken", fakeToken);
      setToken(fakeToken);
      return true;
    }
    return false;
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("authToken");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
