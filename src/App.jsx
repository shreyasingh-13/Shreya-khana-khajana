import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme/theme';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import AppRouter from './routes/AppRouter';

/**
 * App - Root component.
 * Wraps the entire application with:
 *  1. BrowserRouter – client-side routing
 *  2. ThemeProvider – MUI theme (single brand color)
 *  3. CssBaseline – MUI CSS reset
 *  4. AuthProvider – global auth state
 *  5. CartProvider – global cart state
 */
const App = () => {
  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>
          <CartProvider>
            <AppRouter />
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;
