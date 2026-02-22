import React from 'react';
import {
    Card,
    CardMedia,
    CardContent,
    CardActions,
    Typography,
    Box,
    Chip,
    Rating,
} from '@mui/material';
import { ShoppingCart, LocalDining, Restaurant } from '@mui/icons-material';
import CustomButton from './CustomButton';
import { useCart } from '../../context/CartContext';

/**
 * FoodCard – displays a single menu item with image, details, and Add to Cart.
 * @param {object} item – menu item object from constants.js
 */
const FoodCard = ({ item }) => {
    const { addToCart, cartItems } = useCart();
    const inCart = cartItems.find((i) => i.id === item.id);

    const isVeg = item.category === 'Veg' || item.category === 'Dessert' || item.category === 'Drinks';

    return (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s ease, box-shadow 0.3s ease',
                '&:hover': { transform: 'translateY(-4px)' },
            }}
        >
            {/* Food Image */}
            <Box sx={{ position: 'relative' }}>
                <CardMedia
                    component="img"
                    height="200"
                    image={item.image}
                    alt={item.name}
                    sx={{ objectFit: 'cover' }}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80`;
                    }}
                />
                {/* Veg / Non-Veg indicator */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        bgcolor: 'white',
                        borderRadius: '50%',
                        p: 0.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: 2,
                    }}
                >
                    {isVeg ? (
                        <LocalDining sx={{ color: 'success.main', fontSize: 18 }} />
                    ) : (
                        <Restaurant sx={{ color: 'error.main', fontSize: 18 }} />
                    )}
                </Box>
                {/* Category chip */}
                <Chip
                    label={item.category}
                    size="small"
                    sx={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        bgcolor: 'primary.main',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: '0.7rem',
                    }}
                />
            </Box>

            {/* Content */}
            <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom noWrap>
                    {item.name}
                </Typography>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        mb: 1,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    {item.description}
                </Typography>
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                    <Rating value={item.rating} precision={0.1} size="small" readOnly />
                    <Typography variant="caption" color="text.secondary">
                        ({item.rating})
                    </Typography>
                </Box>
                <Typography variant="h6" color="primary.main" fontWeight={700}>
                    ₹{item.price}
                </Typography>
            </CardContent>

            {/* Add to Cart */}
            <CardActions sx={{ px: 2, pb: 2 }}>
                <CustomButton
                    fullWidth
                    size="small"
                    onClick={() => addToCart(item)}
                    startIcon={<ShoppingCart />}
                    variant={inCart ? 'outlined' : 'contained'}
                >
                    {inCart ? `In Cart (${inCart.quantity})` : 'Add to Cart'}
                </CustomButton>
            </CardActions>
        </Card>
    );
};

export default FoodCard;
