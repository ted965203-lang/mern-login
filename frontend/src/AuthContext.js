import React, { createContext, useContext, useState, useEffect } from 'react';
import { setAuthToken } from './api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const token = localStorage.getItem('authToken');
      const userJson = localStorage.getItem('authUser');
      if (token) {
        setAuthToken(token);
        setIsAuthenticated(true);
        if (userJson) {
          setUser(JSON.parse(userJson));
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (e) {
      setIsAuthenticated(false);
      setUser(null);
    }
  }, []);

  function login(token, userObj) {
    if (token) {
      setAuthToken(token);
      setIsAuthenticated(true);
      setUser(userObj || null);
      try { localStorage.setItem('authUser', JSON.stringify(userObj || null)); } catch (e) { }
    }
  }

  function logout() {
    setAuthToken(null);
    setIsAuthenticated(false);
    setUser(null);
    try { localStorage.removeItem('authUser'); } catch (e) { }
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export default AuthContext;
