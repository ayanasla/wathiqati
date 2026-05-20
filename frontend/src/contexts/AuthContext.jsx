import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as api from '../services/api.client';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    setError(null);

    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }, []);

  const handleAuthRefreshed = useCallback(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken && storedToken !== token) {
      setToken(storedToken);
    }
  }, [token]);

  const handleAuthExpired = useCallback(() => {
    logout();
    setError('Your session has expired. Please log in again.');
  }, [logout]);

  const handleStorageEvent = useCallback((event) => {
    if (event.key === 'token') {
      const newToken = event.newValue;
      if (!newToken) {
        logout();
        setError('Your session has expired. Please log in again.');
      } else if (newToken !== token) {
        setToken(newToken);
      }
    }

    if (event.key === 'user' && event.newValue) {
      try {
        setUser(JSON.parse(event.newValue));
      } catch {
        // Ignore malformed user state from another tab.
      }
    }
  }, [logout, token]);
  // Initialize auth state from localStorage and validate token
  useEffect(() => {
    let isMounted = true;

    const initAuth = async () => {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        try {
          setUser(JSON.parse(storedUser));

          // Verify token is still valid by fetching user profile.
          // If the token is expired, the existing api refresh flow should handle silent refresh.
          const response = await api.getMe();
          if (response?.success) {
            setUser(response.user);
            localStorage.setItem('user', JSON.stringify(response.user));
          }
        } catch (err) {
          console.error('Token validation failed:', err);
          // Do not log out immediately; let auth:expired handler manage final logout.
        }
      }

      if (isMounted) {
        setLoading(false);
      }
    };

    initAuth();
    window.addEventListener('auth:refreshed', handleAuthRefreshed);
    window.addEventListener('auth:expired', handleAuthExpired);
    window.addEventListener('storage', handleStorageEvent);

    return () => {
      isMounted = false;
      window.removeEventListener('auth:refreshed', handleAuthRefreshed);
      window.removeEventListener('auth:expired', handleAuthExpired);
      window.removeEventListener('storage', handleStorageEvent);
    };
  }, [handleAuthExpired, handleAuthRefreshed, handleStorageEvent]);

  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.login(email, password);

      const success = response?.success ?? !!response?.token;
      if (success) {
        setToken(response.token);
        setUser(response.user);

        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        return { success: true };
      } else {
        setError(response.message || 'Login failed');
        return { success: false, error: response.message };
      }
    } catch (err) {
      const errorMessage = err.message || 'Login failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.register(userData);

      if (response.success) {
        setToken(response.token);
        setUser(response.user);

        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));

        return { success: true };
      } else {
        setError(response.message || 'Registration failed');
        return { success: false, error: response.message };
      }
    } catch (err) {
      const errorMessage = err.message || 'Registration failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (profileData) => {
    try {
      setError(null);
      const response = await api.updateProfile(profileData);

      if (response.success) {
        setUser(response.user);
        localStorage.setItem('user', JSON.stringify(response.user));
        return { success: true };
      } else {
        setError(response.message || 'Profile update failed');
        return { success: false, error: response.message };
      }
    } catch (err) {
      const errorMessage = err.message || 'Profile update failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const changePassword = async (oldPassword, newPassword) => {
    try {
      setError(null);
      await api.changePassword(oldPassword, newPassword);
      return { success: true };
    } catch (err) {
      const errorMessage = err.message || 'Password change failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Authentication status methods
  const isAuthenticated = () => {
    return !!user && !!token;
  };

  // Role-based access control methods
  const hasRole = (role) => {
    return user?.role === role;
  };

  const isAdmin = () => {
    return hasRole('admin');
  };

  const isCitizen = () => {
    return hasRole('citizen');
  };

  const isEmployee = () => {
    return hasRole('employee');
  };

  const isUser = () => {
    return isCitizen() || isEmployee();
  };

  // Check if user can access admin features
  const canAccessAdmin = () => {
    return isAuthenticated() && isAdmin();
  };

  // Check if user can access user features
  const canAccessUser = () => {
    return isAuthenticated() && (isUser() || isAdmin());
  };

  const value = {
    user,
    token,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    isAuthenticated,
    hasRole,
    isAdmin,
    isCitizen,
    isEmployee,
    isUser,
    canAccessAdmin,
    canAccessUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
