import { createContext, useContext, useEffect, useState } from "react";
import {
  loginService,
  registerService,
  getProfileService,
  logoutService,
} from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await getProfileService();
        setUser(data);
      } catch (error) {
        // ✅ IMPORTANT: 401 = normal case (no user)
        if (error.response?.status === 401) {
          setUser(null); // silent
        } else {
          console.error("Auth Error:", error); // only real errors
        }
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (formData) => {
    const user = await loginService(formData);
    setUser(user);
    return user;
  };

  const register = async (formData) => {
    const user = await registerService(formData);
    setUser(user);
    return user;
  };

  const logout = async () => {
    await logoutService();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);