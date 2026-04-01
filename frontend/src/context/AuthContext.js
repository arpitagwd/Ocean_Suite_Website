

// import React, { createContext, useContext, useState, useEffect } from "react";

// const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   // Persist user in localStorage so login survives page refresh
//   const [user, setUser] = useState(() => {
//     try {
//       const stored = localStorage.getItem("oceansuite_user");
//       return stored ? JSON.parse(stored) : null;
//     } catch {
//       return null;
//     }
//   });

//   // Sync to localStorage whenever user changes
//   useEffect(() => {
//     if (user) {
//       localStorage.setItem("oceansuite_user", JSON.stringify(user));
//     } else {
//       localStorage.removeItem("oceansuite_user");
//     }
//   }, [user]);

//   const login = (userData) => {
//     setUser({
//       ...userData,
//       loginTime: new Date().toISOString(),
//     });
//   };

//   const logout = () => setUser(null);

//   const updateUser = (updates) => {
//     setUser(prev => prev ? { ...prev, ...updates } : null);
//   };

//   const isLoggedIn = !!user;

//   return (
//     <AuthContext.Provider value={{ user, login, logout, updateUser, isLoggedIn }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   return useContext(AuthContext);
// }


import React, { createContext, useContext, useState, useEffect } from "react";
import { authAPI } from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [loading, setLoading] = useState(true);

  // On app load — restore user from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("oceansuite_user");
      if (stored) setUser(JSON.parse(stored));
    } catch {
      localStorage.removeItem("oceansuite_user");
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Register ─────────────────────────────────────────────────────────────
  const register = async (firstName, lastName, email, password) => {
    const data = await authAPI.register(firstName, lastName, email, password);
    const userData = { ...data.user, token: data.token };
    setUser(userData);
    localStorage.setItem("oceansuite_user", JSON.stringify(userData));
    return data;
  };

  // ── Login ─────────────────────────────────────────────────────────────────
  const login = async (email, password) => {
    const data = await authAPI.login(email, password);
    const userData = { ...data.user, token: data.token };
    setUser(userData);
    localStorage.setItem("oceansuite_user", JSON.stringify(userData));
    return data;
  };

  // ── Logout ────────────────────────────────────────────────────────────────
  const logout = () => {
    setUser(null);
    localStorage.removeItem("oceansuite_user");
  };

  // ── Update profile ────────────────────────────────────────────────────────
  const updateUser = async (updates) => {
    const data = await authAPI.updateProfile(updates);
    const updated = { ...user, ...data.user };
    setUser(updated);
    localStorage.setItem("oceansuite_user", JSON.stringify(updated));
    return data;
  };

  const isLoggedIn = !!user;
  const isAdmin    = user?.role === "admin";

  return (
    <AuthContext.Provider value={{
      user, loading, isLoggedIn, isAdmin,
      register, login, logout, updateUser,
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
