// frontend/src/context/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import * as authService from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    console.log('🔐 Checking authentication...');
    
    if (token) {
      // Check if token is expired before loading user
      if (isTokenExpired(token)) {
        console.log('⏰ Token expired');
        logout();
        return;
      }
      
      loadUser();
    } else {
      console.log('❌ No token found');
      setLoading(false);
    }
  }, [token]);

  // Check if JWT token is expired
  const isTokenExpired = (token) => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return Date.now() >= payload.exp * 1000;
    } catch (error) {
      console.error('Error parsing token:', error);
      return true;
    }
  };

  const loadUser = async () => {
    try {
      console.log('📡 Loading user data...');
      const userData = await authService.getMe();
      console.log('✅ User loaded:', userData.email);
      setUser(userData);
    } catch (error) {
      console.error('❌ Failed to load user:', error.response?.data?.message || error.message);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const { token, user } = await authService.login(email, password);
      localStorage.setItem('token', token);
      setToken(token);
      setUser(user);
      console.log('✅ Login successful');
      return user;
    } catch (error) {
      console.error('❌ Login failed:', error.response?.data?.message || error.message);
      throw error;
    }
  };

  const signup = async (userData) => {
    try {
      const { token, user } = await authService.signup(userData);
      localStorage.setItem('token', token);
      setToken(token);
      setUser(user);
      return user;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    console.log('👋 Logging out...');
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    loading,
    token,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
    isHost: user?.role === 'host'
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};