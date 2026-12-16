import { createContext, useContext, useEffect, useState } from "react";
import { api, setUnauthorizedHandler } from "../api/client";
import { FIELDS } from "../api/fields";

const AuthContext = createContext(null);

function readRole(token) {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(payload)).role || null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(sessionStorage.getItem("token"));
  const role = token ? readRole(token) : null;

  const logout = () => {
    sessionStorage.removeItem("token");
    setToken(null);
  };

  useEffect(() => setUnauthorizedHandler(logout), []);

  const login = async (email, password) => {
    const data = await api("/api/auth/login", { method: "POST", body: { email, password } });
    const t = data.token || data.accessToken;
    if (!t) throw new Error("No token in the login response.");
    sessionStorage.setItem("token", t);
    setToken(t);
  };

  const register = async (name, email, password) => {
    await api("/api/auth/register", {
      method: "POST",
      body: { [FIELDS.registerName]: name, email, password },
    });
    await login(email, password);
  };

  return (
    <AuthContext.Provider value={{ token, role, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
