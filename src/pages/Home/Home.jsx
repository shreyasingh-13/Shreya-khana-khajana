import React, { useEffect, useRef } from 'react';
import {
    Box,
    Container,
    Typography,
    Button,
    Paper,
    Avatar,
    Divider,
} from '@mui/material';
import {
    Restaurant,
    Star,
    TrendingUp,
    LocalOffer,
    DeliveryDining,
    AccessTime,
    Verified,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MENU_ITEMS, APP_NAME } from '../../utils/constants';
import FoodCard from '../../components/common/FoodCard';

// Featured: pick top 4 dishes
const FEATURED = MENU_ITEMS.filter((i) => i.rating >= 4.7).slice(0, 4);

const STATS = [
    { icon: <Star sx={{ fontSize: 32, color: 'primary.main' }} />, value: '4.8★', label: 'Average Rating' },
    { icon: <TrendingUp sx={{ fontSize: 32, color: 'primary.main' }} />, value: '5000+', label: 'Orders Served' },
    { icon: <LocalOffer sx={{ fontSize: 32, color: 'primary.main' }} />, value: '50+', label: 'Menu Items' },
    { icon: <Verified sx={{ fontSize: 32, color: 'primary.main' }} />, value: '100%', label: 'Fresh Ingredients' },
];

const FEATURES = [
    {
        icon: <DeliveryDining sx={{ fontSize: 40, color: 'primary.main' }} />,
        title: 'Fast Delivery',
        desc: 'Hot food delivered to your doorstep within 30 minutes.',
    },
    {
        icon: <Star sx={{ fontSize: 40, color: 'primary.main' }} />,
        title: 'Best Quality',
        desc: 'Freshly prepared with premium ingredients and authentic recipes.',
    },
    {
        icon: <AccessTime sx={{ fontSize: 40, color: 'primary.main' }} />,
        title: 'Open Daily',
        desc: "We're open 7 days a week, from 9 AM to 11 PM.",
    },
];

const Home = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    return (
        <Box>
            {/* ── Hero Section ── */}
            <Box
                sx={{
                    minHeight: { xs: '80vh', md: '90vh' },
                    background: 'linear-gradient(135deg, #D84315 0%, #BF360C 55%, #7B1A0C 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* Decorative circles */}
                <Box
                    sx={{
                        position: 'absolute',
                        width: 500,
                        height: 500,
                        borderRadius: '50%',
                        bgcolor: 'rgba(255,255,255,0.05)',
                        top: -100,
                        right: -100,
                    }}
                />
                <Box
                    sx={{
                        position: 'absolute',
                        width: 300,
                        height: 300,
                        borderRadius: '50%',
                        bgcolor: 'rgba(255,255,255,0.05)',
                        bottom: -80,
                        left: -80,
                    }}
                />

                <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                            gap: 6,
                            alignItems: 'center',
                        }}
                    >
                        {/* Left: Text */}
                        <Box>
                            <Box
                                sx={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 1,
                                    bgcolor: 'rgba(255,255,255,0.15)',
                                    borderRadius: 50,
                                    px: 2,
                                    py: 0.75,
                                    mb: 3,
                                }}
                            >
                                <Restaurant sx={{ color: 'white', fontSize: 18 }} />
                                <Typography variant="body2" color="white" fontWeight={600}>
                                    Authentic Indian Cuisine
                                </Typography>
                            </Box>

                            <Typography
                                variant="h2"
                                fontWeight={800}
                                color="white"
                                sx={{
                                    fontSize: { xs: '2.2rem', md: '3.2rem' },
                                    lineHeight: 1.15,
                                    mb: 2,
                                }}
                            >
                                Welcome to{' '}
                                <Box component="span" sx={{ color: '#FFD54F' }}>
                                    {APP_NAME}
                                </Box>
                            </Typography>

                            <Typography
                                variant="h5"
                                sx={{ color: 'rgba(255,255,255,0.85)', mb: 4, fontWeight: 400, lineHeight: 1.6 }}
                            >
                                {user ? `Hey ${user.name?.split(' ')[0]}! 👋` : 'Authentic Flavors,'}&nbsp;
                                Where every bite tells a story.
                            </Typography>

                            <Box display="flex" gap={2} flexWrap="wrap">
                                <Button
                                    variant="contained"
                                    size="large"
                                    onClick={() => navigate('/menu')}
                                    sx={{
                                        bgcolor: 'white',
                                        color: 'primary.main',
                                        fontWeight: 700,
                                        px: 4,
                                        py: 1.5,
                                        fontSize: '1rem',
                                        '&:hover': { bgcolor: '#FFF8E1', transform: 'translateY(-2px)' },
                                        transition: 'all 0.2s',
                                    }}
                                >
                                    🍽️ Order Now
                                </Button>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    onClick={() => navigate('/menu')}
                                    sx={{
                                        borderColor: 'rgba(255,255,255,0.7)',
                                        color: 'white',
                                        fontWeight: 600,
                                        px: 4,
                                        py: 1.5,
                                        fontSize: '1rem',
                                        '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
                                    }}
                                >
                                    View Menu
                                </Button>
                            </Box>
                        </Box>

                        {/* Right: Image grid */}
                        <Box
                            sx={{
                                display: { xs: 'none', md: 'grid' },
                                gridTemplateColumns: '1fr 1fr',
                                gap: 2,
                            }}
                        >
                            {MENU_ITEMS.slice(0, 4).map((item, i) => (
                                <Box
                                    key={item.id}
                                    sx={{
                                        borderRadius: 4,
                                        overflow: 'hidden',
                                        height: i % 2 === 0 ? 200 : 160,
                                        alignSelf: i % 2 === 0 ? 'start' : 'end',
                                        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                                        transform: i % 2 === 0 ? 'translateY(10px)' : 'translateY(-10px)',
                                    }}
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        onError={(e) => {
                                            e.target.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80';
                                        }}
                                    />
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Container>
            </Box>

            {/* ── Stats Section ── */}
            <Box sx={{ bgcolor: 'white', py: 5 }}>
                <Container maxWidth="lg">
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' },
                            gap: 3,
                        }}
                    >
                        {STATS.map((stat) => (
                            <Box key={stat.label} textAlign="center" sx={{ py: 2 }}>
                                {stat.icon}
                                <Typography variant="h4" fontWeight={800} mt={1}>
                                    {stat.value}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {stat.label}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                </Container>
            </Box>

            <Divider />

            {/* ── Featured Dishes ── */}
            <Box sx={{ bgcolor: 'background.default', py: 8 }}>
                <Container maxWidth="lg">
                    <Box textAlign="center" mb={5}>
                        <Typography
                            variant="overline"
                            color="primary.main"
                            fontWeight={700}
                            letterSpacing={2}
                        >
                            Chef's Special
                        </Typography>
                        <Typography variant="h4" fontWeight={800} mt={0.5}>
                            Featured Dishes
                        </Typography>
                        <Typography variant="body1" color="text.secondary" mt={1}>
                            Our highest-rated dishes, loved by thousands of customers
                        </Typography>
                    </Box>

                    {/* CSS Grid for food cards */}
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                sm: 'repeat(2, 1fr)',
                                lg: 'repeat(4, 1fr)',
                            },
                            gap: 3,
                        }}
                    >
                        {FEATURED.map((item) => (
                            <FoodCard key={item.id} item={item} />
                        ))}
                    </Box>

                    <Box textAlign="center" mt={5}>
                        <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={() => navigate('/menu')}
                            sx={{ px: 5, py: 1.5 }}
                        >
                            View Full Menu
                        </Button>
                    </Box>
                </Container>
            </Box>

            {/* ── Why Choose Us ── */}
            <Box sx={{ bgcolor: 'white', py: 8 }}>
                <Container maxWidth="lg">
                    <Box textAlign="center" mb={5}>
                        <Typography variant="overline" color="primary.main" fontWeight={700} letterSpacing={2}>
                            Our Promise
                        </Typography>
                        <Typography variant="h4" fontWeight={800} mt={0.5}>
                            Why Choose Us?
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                            gap: 4,
                        }}
                    >
                        {FEATURES.map((f) => (
                            <Paper
                                key={f.title}
                                elevation={0}
                                sx={{
                                    p: 4,
                                    textAlign: 'center',
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    borderRadius: 4,
                                    '&:hover': { borderColor: 'primary.main', transform: 'translateY(-4px)' },
                                    transition: 'all 0.3s ease',
                                }}
                            >
                                <Box mb={2}>{f.icon}</Box>
                                <Typography variant="h6" fontWeight={700} mb={1}>
                                    {f.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {f.desc}
                                </Typography>
                            </Paper>
                        ))}
                    </Box>
                </Container>
            </Box>

            {/* ── CTA Banner ── */}
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #D84315, #BF360C)',
                    py: 8,
                }}
            >
                <Container maxWidth="md">
                    <Box textAlign="center">
                        <Typography variant="h4" fontWeight={800} color="white" mb={2}>
                            Ready to Order? 🍛
                        </Typography>
                        <Typography variant="h6" color="rgba(255,255,255,0.85)" mb={4} fontWeight={400}>
                            Explore our full menu with 50+ authentic Indian dishes
                        </Typography>
                        <Button
                            variant="contained"
                            size="large"
                            onClick={() => navigate('/menu')}
                            sx={{
                                bgcolor: 'white',
                                color: 'primary.main',
                                fontWeight: 700,
                                px: 5,
                                py: 1.5,
                                fontSize: '1rem',
                                '&:hover': { bgcolor: '#FFF8E1', transform: 'translateY(-2px)' },
                                transition: 'all 0.2s',
                            }}
                        >
                            Explore Menu
                        </Button>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
};

export default Home;
