import React, { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Typography,
    Chip,
    TextField,
    InputAdornment,
    Stack,
    Alert,
} from '@mui/material';
import { Search, FilterList } from '@mui/icons-material';
import { fetchMenuByCategory } from '../../services/menuService';
import FoodCard from '../../components/common/FoodCard';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { CATEGORIES } from '../../utils/constants';

const Menu = () => {
    const [items, setItems] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Load items when category changes
    useEffect(() => {
        const load = async () => {
            setLoading(true);
            setError('');
            try {
                const data = await fetchMenuByCategory(activeCategory);
                setItems(data);
                setFiltered(data);
            } catch {
                setError('Failed to load menu. Please try again.');
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [activeCategory]);

    // Filter by search query
    useEffect(() => {
        if (!searchQuery.trim()) {
            setFiltered(items);
            return;
        }
        const q = searchQuery.toLowerCase();
        setFiltered(
            items.filter(
                (i) =>
                    i.name.toLowerCase().includes(q) ||
                    i.description.toLowerCase().includes(q)
            )
        );
    }, [searchQuery, items]);

    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '80vh' }}>
            {/* Page Header */}
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #D84315, #BF360C)',
                    py: { xs: 5, md: 7 },
                    textAlign: 'center',
                }}
            >
                <Container>
                    <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.8)', letterSpacing: 3 }}>
                        Explore
                    </Typography>
                    <Typography variant="h3" fontWeight={800} color="white" mt={0.5}>
                        Our Menu
                    </Typography>
                    <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.8)', fontWeight: 400, mt: 1 }}>
                        Fresh • Authentic • Delicious
                    </Typography>
                </Container>
            </Box>

            <Container maxWidth="lg" sx={{ py: 5 }}>
                {/* Search Bar */}
                <Box mb={4}>
                    <TextField
                        fullWidth
                        placeholder="Search dishes by name or description..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search color="action" />
                                </InputAdornment>
                            ),
                            sx: { borderRadius: 3, bgcolor: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
                        }}
                    />
                </Box>

                {/* Category Filter Chips */}
                <Box mb={4}>
                    <Box display="flex" alignItems="center" gap={1} mb={2}>
                        <FilterList color="action" fontSize="small" />
                        <Typography variant="body2" color="text.secondary" fontWeight={600}>
                            Filter by Category
                        </Typography>
                    </Box>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                        {CATEGORIES.map((cat) => (
                            <Chip
                                key={cat}
                                label={cat}
                                onClick={() => setActiveCategory(cat)}
                                variant={activeCategory === cat ? 'filled' : 'outlined'}
                                color={activeCategory === cat ? 'primary' : 'default'}
                                sx={{
                                    fontWeight: 600,
                                    fontSize: '0.85rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    '&:hover': { transform: 'translateY(-1px)' },
                                    mb: 1,
                                }}
                            />
                        ))}
                    </Stack>
                </Box>

                {/* Error State */}
                {error && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {error}
                    </Alert>
                )}

                {/* Loading State */}
                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <>
                        {/* Result count */}
                        <Typography variant="body2" color="text.secondary" mb={3} fontWeight={600}>
                            Showing {filtered.length} item{filtered.length !== 1 ? 's' : ''}
                            {activeCategory !== 'All' ? ` in "${activeCategory}"` : ''}
                            {searchQuery ? ` for "${searchQuery}"` : ''}
                        </Typography>

                        {filtered.length === 0 ? (
                            <Box textAlign="center" py={8}>
                                <Typography variant="h6" color="text.secondary" mb={1}>
                                    🍽️ No dishes found
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Try a different search term or category.
                                </Typography>
                            </Box>
                        ) : (
                            /* CSS Grid layout for menu cards */
                            <Box
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: {
                                        xs: '1fr',
                                        sm: 'repeat(2, 1fr)',
                                        md: 'repeat(3, 1fr)',
                                        lg: 'repeat(4, 1fr)',
                                    },
                                    gap: 3,
                                }}
                            >
                                {filtered.map((item) => (
                                    <FoodCard key={item.id} item={item} />
                                ))}
                            </Box>
                        )}
                    </>
                )}
            </Container>
        </Box>
    );
};

export default Menu;
