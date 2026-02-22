import React from 'react';
import { Box, Container, Typography, Link, Divider, Grid } from '@mui/material';
import {
    Restaurant,
    Phone,
    Email,
    LocationOn,
    Facebook,
    Instagram,
    Twitter,
} from '@mui/icons-material';
import { APP_NAME } from '../../utils/constants';

const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                bgcolor: '#1A1A1A',
                color: 'white',
                mt: 'auto',
                pt: 6,
                pb: 3,
            }}
        >
            <Container maxWidth="lg">
                {/* CSS Grid layout for footer columns */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: '1fr 1fr',
                            md: '2fr 1fr 1fr 1fr',
                        },
                        gap: 4,
                        mb: 4,
                    }}
                >
                    {/* Brand column */}
                    <Box>
                        <Box display="flex" alignItems="center" gap={1} mb={2}>
                            <Restaurant sx={{ color: 'primary.main', fontSize: 32 }} />
                            <Typography variant="h6" fontWeight={800} color="primary.main">
                                {APP_NAME}
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ color: 'grey.400', mb: 2, lineHeight: 1.8 }}>
                            Bringing authentic Indian flavors to your table. Made with love, served with passion.
                        </Typography>
                        {/* Social Icons */}
                        <Box display="flex" gap={1}>
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <Box
                                    key={i}
                                    sx={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: '50%',
                                        bgcolor: 'rgba(255,255,255,0.1)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        transition: 'bgcolor 0.2s',
                                        '&:hover': { bgcolor: 'primary.main' },
                                    }}
                                >
                                    <Icon sx={{ fontSize: 18 }} />
                                </Box>
                            ))}
                        </Box>
                    </Box>

                    {/* Quick Links */}
                    <Box>
                        <Typography variant="subtitle1" fontWeight={700} mb={2}>
                            Quick Links
                        </Typography>
                        {['Home', 'Menu', 'Orders', 'Profile'].map((item) => (
                            <Typography
                                key={item}
                                variant="body2"
                                sx={{
                                    color: 'grey.400',
                                    mb: 1,
                                    cursor: 'pointer',
                                    '&:hover': { color: 'primary.main' },
                                    transition: 'color 0.2s',
                                }}
                            >
                                {item}
                            </Typography>
                        ))}
                    </Box>

                    {/* Categories */}
                    <Box>
                        <Typography variant="subtitle1" fontWeight={700} mb={2}>
                            Categories
                        </Typography>
                        {['Veg', 'Non-Veg', 'Dessert', 'Drinks'].map((cat) => (
                            <Typography
                                key={cat}
                                variant="body2"
                                sx={{
                                    color: 'grey.400',
                                    mb: 1,
                                    cursor: 'pointer',
                                    '&:hover': { color: 'primary.main' },
                                    transition: 'color 0.2s',
                                }}
                            >
                                {cat}
                            </Typography>
                        ))}
                    </Box>

                    {/* Contact */}
                    <Box>
                        <Typography variant="subtitle1" fontWeight={700} mb={2}>
                            Contact Us
                        </Typography>
                        {[
                            { icon: <LocationOn sx={{ fontSize: 18 }} />, text: '123 Food Street, Mumbai, MH 400001' },
                            { icon: <Phone sx={{ fontSize: 18 }} />, text: '+91 98765 43210' },
                            { icon: <Email sx={{ fontSize: 18 }} />, text: 'info@skk.com' },
                        ].map(({ icon, text }, i) => (
                            <Box key={i} display="flex" gap={1} mb={1.5} alignItems="flex-start">
                                <Box sx={{ color: 'primary.main', mt: 0.2 }}>{icon}</Box>
                                <Typography variant="body2" sx={{ color: 'grey.400' }}>{text}</Typography>
                            </Box>
                        ))}
                    </Box>
                </Box>

                <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 3 }} />

                <Box
                    display="flex"
                    flexDirection={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    alignItems="center"
                    gap={1}
                >
                    <Typography variant="body2" sx={{ color: 'grey.500' }}>
                        © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'grey.600' }}>
                        Made with ❤️ in India
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;
