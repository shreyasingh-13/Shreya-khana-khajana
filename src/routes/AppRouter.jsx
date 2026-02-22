import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material';

// Layout
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

// Route Guard
import PrivateRoute from './PrivateRoute';

// Auth Pages (no Navbar/Footer)
import Login from '../pages/Auth/Login';
import Signup from '../pages/Auth/Signup';
import ForgotPassword from '../pages/Auth/ForgotPassword';

// Main Pages
import Home from '../pages/Home/Home';
import Menu from '../pages/Menu/Menu';
import Orders from '../pages/Orders/Orders';
import Profile from '../pages/Profile/Profile';

/**
 * MainLayout – wraps authenticated pages with Navbar + Footer.
 */
const MainLayout = ({ children }) => (
    <Box display="flex" flexDirection="column" minHeight="100vh">
        <Navbar />
        <Box component="main" flex={1}>
            {children}
        </Box>
        <Footer />
    </Box>
);

/**
 * AppRouter – defines all application routes.
 * Public routes: /login, /signup, /forgot-password
 * Protected routes: /home, /menu, /orders, /profile
 */
const AppRouter = () => {
    return (
        <Routes>
            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* ── Public Auth Routes (no layout) ── */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* ── Protected Routes (with Navbar + Footer) ── */}
            <Route
                path="/home"
                element={
                    <PrivateRoute>
                        <MainLayout>
                            <Home />
                        </MainLayout>
                    </PrivateRoute>
                }
            />
            <Route
                path="/menu"
                element={
                    <PrivateRoute>
                        <MainLayout>
                            <Menu />
                        </MainLayout>
                    </PrivateRoute>
                }
            />
            <Route
                path="/orders"
                element={
                    <PrivateRoute>
                        <MainLayout>
                            <Orders />
                        </MainLayout>
                    </PrivateRoute>
                }
            />
            <Route
                path="/profile"
                element={
                    <PrivateRoute>
                        <MainLayout>
                            <Profile />
                        </MainLayout>
                    </PrivateRoute>
                }
            />

            {/* 404 fallback */}
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
};

export default AppRouter;
