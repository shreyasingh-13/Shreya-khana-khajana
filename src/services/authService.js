// Mock authentication service using localStorage

import { AUTH_KEY } from '../utils/constants';

/**
 * Simulate delay for realistic async behavior
 */
const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Register a new user. Stores in localStorage.
 */
export const registerUser = async (userData) => {
    await delay();
    const users = JSON.parse(localStorage.getItem('skk_users') || '[]');
    const exists = users.find((u) => u.email === userData.email);
    if (exists) throw new Error('An account with this email already exists.');
    const newUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        password: userData.password, // In real app, hash password!
        phone: userData.phone || '',
        address: userData.address || '',
        createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem('skk_users', JSON.stringify(users));
    // Save session (omit password)
    const { password, ...session } = newUser;
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return session;
};

/**
 * Log in an existing user.
 */
export const loginUser = async (email, password, remember = false) => {
    await delay();
    const users = JSON.parse(localStorage.getItem('skk_users') || '[]');
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) throw new Error('Invalid email or password. Please try again.');
    const { password: _pw, ...session } = user;
    if (remember) {
        localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    } else {
        sessionStorage.setItem(AUTH_KEY, JSON.stringify(session));
    }
    return session;
};

/**
 * Get currently logged-in user.
 */
export const getCurrentUser = () => {
    const ls = localStorage.getItem(AUTH_KEY);
    const ss = sessionStorage.getItem(AUTH_KEY);
    if (ls) return JSON.parse(ls);
    if (ss) return JSON.parse(ss);
    return null;
};

/**
 * Logout the current user.
 */
export const logoutUser = () => {
    localStorage.removeItem(AUTH_KEY);
    sessionStorage.removeItem(AUTH_KEY);
};

/**
 * Update user profile.
 */
export const updateUserProfile = async (userId, updatedData) => {
    await delay();
    const users = JSON.parse(localStorage.getItem('skk_users') || '[]');
    const idx = users.findIndex((u) => u.id === userId);
    if (idx === -1) throw new Error('User not found.');
    users[idx] = { ...users[idx], ...updatedData };
    localStorage.setItem('skk_users', JSON.stringify(users));
    const { password: _pw, ...session } = users[idx];
    // Update both storages
    if (localStorage.getItem(AUTH_KEY)) localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    if (sessionStorage.getItem(AUTH_KEY)) sessionStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return session;
};

/**
 * Mock "forgot password" — always succeeds.
 */
export const forgotPassword = async (email) => {
    await delay();
    const users = JSON.parse(localStorage.getItem('skk_users') || '[]');
    const exists = users.find((u) => u.email === email);
    if (!exists) throw new Error('No account found with this email address.');
    return true;
};
