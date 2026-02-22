import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCurrentUser, logoutUser } from '../services/authService';

// Create the Auth Context
const AuthContext = createContext(null);

/**
 * AuthProvider – wraps the whole app and provides auth state globally.
 * Reads persisted user from localStorage / sessionStorage on mount.
 */
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // initial auth check

    // On app load, check localStorage / sessionStorage for existing session
    useEffect(() => {
        const savedUser = getCurrentUser();
        if (savedUser) setUser(savedUser);
        setLoading(false);
    }, []);

    /** Call after successful login/signup – sets the user in state */
    const login = useCallback((userData) => {
        setUser(userData);
    }, []);

    /** Logout – clears storage and state */
    const logout = useCallback(() => {
        logoutUser();
        setUser(null);
    }, []);

    /** Update user profile data in state */
    const updateUser = useCallback((updatedData) => {
        setUser((prev) => ({ ...prev, ...updatedData }));
    }, []);

    const value = {
        user,
        loading,
        isAuthenticated: !!user,
        login,
        logout,
        updateUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to consume Auth context.
 * Usage: const { user, login, logout } = useAuth();
 */
export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
    return ctx;
};

export default AuthContext;
