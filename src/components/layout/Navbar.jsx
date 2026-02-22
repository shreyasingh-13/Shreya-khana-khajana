import React, { useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Button,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    ListItemIcon,
    Badge,
    Avatar,
    Tooltip,
    Divider,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import {
    Menu as MenuIcon,
    Home as HomeIcon,
    RestaurantMenu,
    Receipt,
    Person,
    ShoppingCart,
    Logout,
    Close,
    Restaurant,
} from '@mui/icons-material';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { APP_NAME } from '../../utils/constants';

const navLinks = [
    { label: 'Home', path: '/home', icon: <HomeIcon /> },
    { label: 'Menu', path: '/menu', icon: <RestaurantMenu /> },
    { label: 'Orders', path: '/orders', icon: <Receipt /> },
    { label: 'Profile', path: '/profile', icon: <Person /> },
];

const Navbar = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [drawerOpen, setDrawerOpen] = useState(false);
    const { user, logout } = useAuth();
    const { totalItems } = useCart();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleNav = (path) => {
        navigate(path);
        setDrawerOpen(false);
    };

    const isActive = (path) => location.pathname === path;

    /* ─── Drawer content (mobile) ─── */
    const drawerContent = (
        <Box sx={{ width: 270 }} role="presentation">
            {/* Drawer Header */}
            <Box
                sx={{
                    bgcolor: 'primary.main',
                    px: 2,
                    py: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <Box display="flex" alignItems="center" gap={1}>
                    <Restaurant sx={{ color: 'white', fontSize: 28 }} />
                    <Typography variant="h6" color="white" fontWeight={700} fontSize="0.9rem">
                        {APP_NAME}
                    </Typography>
                </Box>
                <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: 'white' }}>
                    <Close />
                </IconButton>
            </Box>

            {/* User info */}
            {user && (
                <Box sx={{ px: 2, py: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>
                        {user.name?.charAt(0).toUpperCase()}
                    </Avatar>
                    <Box>
                        <Typography fontWeight={600} variant="body2">{user.name}</Typography>
                        <Typography variant="caption" color="text.secondary">{user.email}</Typography>
                    </Box>
                </Box>
            )}

            <Divider />

            {/* Navigation Links */}
            <List>
                {navLinks.map((link) => (
                    <ListItem key={link.path} disablePadding>
                        <ListItemButton
                            selected={isActive(link.path)}
                            onClick={() => handleNav(link.path)}
                            sx={{
                                '&.Mui-selected': {
                                    bgcolor: 'primary.main',
                                    color: 'white',
                                    '& .MuiListItemIcon-root': { color: 'white' },
                                    '&:hover': { bgcolor: 'primary.dark' },
                                },
                                borderRadius: 2,
                                mx: 1,
                                mb: 0.5,
                            }}
                        >
                            <ListItemIcon sx={{ minWidth: 40 }}>{link.icon}</ListItemIcon>
                            <ListItemText primary={link.label} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>

            <Divider />

            <List>
                <ListItem disablePadding>
                    <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, mx: 1 }}>
                        <ListItemIcon sx={{ minWidth: 40 }}>
                            <Logout color="error" />
                        </ListItemIcon>
                        <ListItemText primary="Logout" sx={{ color: 'error.main' }} />
                    </ListItemButton>
                </ListItem>
            </List>
        </Box>
    );

    return (
        <>
            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    bgcolor: 'white',
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    color: 'text.primary',
                }}
            >
                <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 4 } }}>
                    {/* Logo */}
                    <Box
                        component={Link}
                        to="/home"
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            textDecoration: 'none',
                            color: 'inherit',
                        }}
                    >
                        <Restaurant sx={{ color: 'primary.main', fontSize: 32 }} />
                        <Box>
                            <Typography
                                variant="h6"
                                fontWeight={800}
                                color="primary.main"
                                lineHeight={1.1}
                                sx={{ display: { xs: 'none', sm: 'block' } }}
                            >
                                {APP_NAME}
                            </Typography>
                            <Typography
                                variant="h6"
                                fontWeight={800}
                                color="primary.main"
                                lineHeight={1.1}
                                sx={{ display: { xs: 'block', sm: 'none' }, fontSize: '0.9rem' }}
                            >
                                SKK
                            </Typography>
                        </Box>
                    </Box>

                    {/* Desktop Nav */}
                    {!isMobile && (
                        <Box display="flex" alignItems="center" gap={0.5}>
                            {navLinks.map((link) => (
                                <Button
                                    key={link.path}
                                    startIcon={link.icon}
                                    onClick={() => handleNav(link.path)}
                                    sx={{
                                        color: isActive(link.path) ? 'primary.main' : 'text.primary',
                                        fontWeight: isActive(link.path) ? 700 : 500,
                                        borderBottom: isActive(link.path) ? '2px solid' : '2px solid transparent',
                                        borderColor: isActive(link.path) ? 'primary.main' : 'transparent',
                                        borderRadius: 0,
                                        px: 1.5,
                                        pb: 0.5,
                                        '&:hover': { bgcolor: 'transparent', color: 'primary.main' },
                                    }}
                                >
                                    {link.label}
                                </Button>
                            ))}
                        </Box>
                    )}

                    {/* Right side: Cart + User + Logout */}
                    <Box display="flex" alignItems="center" gap={1}>
                        {/* Cart Badge */}
                        <Tooltip title="View Cart">
                            <IconButton onClick={() => navigate('/orders')} color="inherit">
                                <Badge
                                    badgeContent={totalItems}
                                    color="primary"
                                    sx={{ '& .MuiBadge-badge': { fontWeight: 700 } }}
                                >
                                    <ShoppingCart />
                                </Badge>
                            </IconButton>
                        </Tooltip>

                        {/* Desktop: User avatar + logout */}
                        {!isMobile && user && (
                            <>
                                <Tooltip title={user.name}>
                                    <Avatar
                                        sx={{ bgcolor: 'primary.main', width: 36, height: 36, cursor: 'pointer', fontSize: '0.9rem', fontWeight: 700 }}
                                        onClick={() => navigate('/profile')}
                                    >
                                        {user.name?.charAt(0).toUpperCase()}
                                    </Avatar>
                                </Tooltip>
                                <Button
                                    variant="outlined"
                                    color="primary"
                                    size="small"
                                    startIcon={<Logout />}
                                    onClick={handleLogout}
                                    sx={{ ml: 1 }}
                                >
                                    Logout
                                </Button>
                            </>
                        )}

                        {/* Mobile: Hamburger */}
                        {isMobile && (
                            <IconButton onClick={() => setDrawerOpen(true)} color="inherit">
                                <MenuIcon />
                            </IconButton>
                        )}
                    </Box>
                </Toolbar>
            </AppBar>

            {/* Mobile Drawer */}
            <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                PaperProps={{ sx: { borderRadius: '0 16px 16px 0' } }}
            >
                {drawerContent}
            </Drawer>
        </>
    );
};

export default Navbar;
