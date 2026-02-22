import React, { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Paper,
    IconButton,
    Divider,
    Alert,
    Snackbar,
    Chip,
    Button,
    Avatar,
} from '@mui/material';
import {
    Add,
    Remove,
    Delete,
    ShoppingCartOutlined,
    CheckCircle,
    RestaurantMenu,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CustomButton from '../../components/common/CustomButton';

const Orders = () => {
    const { cartItems, totalItems, totalPrice, increaseQty, decreaseQty, removeFromCart, placeOrder } =
        useCart();
    const navigate = useNavigate();

    const [orderPlaced, setOrderPlaced] = useState(false);
    const [loading, setLoading] = useState(false);
    const [snackOpen, setSnackOpen] = useState(false);
    const [orderId, setOrderId] = useState('');

    const handlePlaceOrder = async () => {
        setLoading(true);
        // Simulate order processing
        await new Promise((r) => setTimeout(r, 1000));
        const order = placeOrder();
        setOrderId(order?.id || '');
        setOrderPlaced(true);
        setSnackOpen(true);
        setLoading(false);
    };

    // ── Empty Cart ──
    if (cartItems.length === 0 && !orderPlaced) {
        return (
            <Box sx={{ bgcolor: 'background.default', minHeight: '80vh' }}>
                <Box sx={{ background: 'linear-gradient(135deg, #D84315, #BF360C)', py: 5, textAlign: 'center' }}>
                    <Container>
                        <Typography variant="h3" fontWeight={800} color="white">
                            Your Cart
                        </Typography>
                    </Container>
                </Box>
                <Container maxWidth="sm" sx={{ py: 10, textAlign: 'center' }}>
                    <ShoppingCartOutlined sx={{ fontSize: 80, color: 'divider', mb: 2 }} />
                    <Typography variant="h5" fontWeight={700} mb={1}>
                        Your cart is empty
                    </Typography>
                    <Typography variant="body1" color="text.secondary" mb={4}>
                        Looks like you haven't added any dishes yet!
                    </Typography>
                    <CustomButton onClick={() => navigate('/menu')} startIcon={<RestaurantMenu />} size="large">
                        Browse Menu
                    </CustomButton>
                </Container>
            </Box>
        );
    }

    // ── Order Confirmed ──
    if (orderPlaced) {
        return (
            <Box sx={{ bgcolor: 'background.default', minHeight: '80vh' }}>
                <Box sx={{ background: 'linear-gradient(135deg, #D84315, #BF360C)', py: 5, textAlign: 'center' }}>
                    <Container>
                        <Typography variant="h3" fontWeight={800} color="white">
                            Order Confirmed!
                        </Typography>
                    </Container>
                </Box>
                <Container maxWidth="sm" sx={{ py: 8, textAlign: 'center' }}>
                    <CheckCircle sx={{ fontSize: 90, color: 'success.main', mb: 3 }} />
                    <Typography variant="h4" fontWeight={800} mb={1}>
                        🎉 Order Placed!
                    </Typography>
                    <Typography variant="h6" color="text.secondary" mb={1} fontWeight={400}>
                        Your order has been confirmed successfully.
                    </Typography>
                    {orderId && (
                        <Chip
                            label={`Order ID: ${orderId}`}
                            color="primary"
                            sx={{ mb: 3, fontWeight: 700, fontSize: '0.9rem', px: 1 }}
                        />
                    )}
                    <Typography variant="body1" color="text.secondary" mb={4}>
                        We're preparing your food with love. It'll be ready soon! 🍛
                    </Typography>
                    <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
                        <CustomButton onClick={() => navigate('/menu')} startIcon={<RestaurantMenu />} size="large">
                            Order More
                        </CustomButton>
                        <Button variant="outlined" onClick={() => setOrderPlaced(false)} size="large">
                            Back to Cart
                        </Button>
                    </Box>
                </Container>
            </Box>
        );
    }

    // ── Cart with Items ──
    return (
        <Box sx={{ bgcolor: 'background.default', minHeight: '80vh' }}>
            {/* Header */}
            <Box sx={{ background: 'linear-gradient(135deg, #D84315, #BF360C)', py: 5, textAlign: 'center' }}>
                <Container>
                    <Typography variant="h3" fontWeight={800} color="white">
                        Your Cart
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.85)', mt: 0.5 }}>
                        {totalItems} item{totalItems !== 1 ? 's' : ''} in your cart
                    </Typography>
                </Container>
            </Box>

            <Container maxWidth="lg" sx={{ py: 5 }}>
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1fr 380px' },
                        gap: 4,
                        alignItems: 'start',
                    }}
                >
                    {/* ── Cart Items ── */}
                    <Box>
                        <Typography variant="h6" fontWeight={700} mb={3}>
                            Order Items
                        </Typography>
                        {cartItems.map((item, idx) => (
                            <React.Fragment key={item.id}>
                                <Paper
                                    elevation={0}
                                    sx={{ p: 2.5, borderRadius: 3, border: '1px solid', borderColor: 'divider', mb: 2 }}
                                >
                                    <Box display="flex" gap={2} alignItems="center">
                                        {/* Image */}
                                        <Avatar
                                            variant="rounded"
                                            src={item.image}
                                            alt={item.name}
                                            sx={{ width: 80, height: 80, borderRadius: 2, flexShrink: 0 }}
                                        />
                                        {/* Details */}
                                        <Box flex={1} minWidth={0}>
                                            <Typography fontWeight={700} noWrap>
                                                {item.name}
                                            </Typography>
                                            <Chip
                                                label={item.category}
                                                size="small"
                                                color="primary"
                                                variant="outlined"
                                                sx={{ mt: 0.5, mb: 1, fontSize: '0.7rem' }}
                                            />
                                            <Typography fontWeight={700} color="primary.main">
                                                ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                                            </Typography>
                                        </Box>

                                        {/* Controls */}
                                        <Box display="flex" flexDirection="column" alignItems="center" gap={1}>
                                            <Box
                                                display="flex"
                                                alignItems="center"
                                                sx={{
                                                    border: '1px solid',
                                                    borderColor: 'divider',
                                                    borderRadius: 2,
                                                    overflow: 'hidden',
                                                }}
                                            >
                                                <IconButton
                                                    size="small"
                                                    onClick={() => decreaseQty(item.id)}
                                                    sx={{ borderRadius: 0 }}
                                                >
                                                    <Remove fontSize="small" />
                                                </IconButton>
                                                <Typography
                                                    sx={{ px: 1.5, fontWeight: 700, minWidth: 28, textAlign: 'center' }}
                                                >
                                                    {item.quantity}
                                                </Typography>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => increaseQty(item.id)}
                                                    sx={{ borderRadius: 0 }}
                                                >
                                                    <Add fontSize="small" />
                                                </IconButton>
                                            </Box>
                                            <IconButton
                                                size="small"
                                                color="error"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                <Delete fontSize="small" />
                                            </IconButton>
                                        </Box>
                                    </Box>
                                </Paper>
                            </React.Fragment>
                        ))}
                    </Box>

                    {/* ── Order Summary ── */}
                    <Box sx={{ position: { md: 'sticky' }, top: { md: 24 } }}>
                        <Paper
                            elevation={0}
                            sx={{ p: 3, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}
                        >
                            <Typography variant="h6" fontWeight={700} mb={3}>
                                Order Summary
                            </Typography>

                            {cartItems.map((item) => (
                                <Box key={item.id} display="flex" justifyContent="space-between" mb={1.5}>
                                    <Typography variant="body2" color="text.secondary">
                                        {item.name} × {item.quantity}
                                    </Typography>
                                    <Typography variant="body2" fontWeight={600}>
                                        ₹{item.price * item.quantity}
                                    </Typography>
                                </Box>
                            ))}

                            <Divider sx={{ my: 2 }} />

                            <Box display="flex" justifyContent="space-between" mb={1}>
                                <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                                <Typography variant="body2" fontWeight={600}>₹{totalPrice}</Typography>
                            </Box>
                            <Box display="flex" justifyContent="space-between" mb={1}>
                                <Typography variant="body2" color="text.secondary">Delivery Fee</Typography>
                                <Typography variant="body2" fontWeight={600} color="success.main">FREE</Typography>
                            </Box>
                            <Box display="flex" justifyContent="space-between" mb={1}>
                                <Typography variant="body2" color="text.secondary">GST (5%)</Typography>
                                <Typography variant="body2" fontWeight={600}>₹{Math.round(totalPrice * 0.05)}</Typography>
                            </Box>

                            <Divider sx={{ my: 2 }} />

                            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                                <Typography variant="h6" fontWeight={800}>Total</Typography>
                                <Typography variant="h5" fontWeight={800} color="primary.main">
                                    ₹{totalPrice + Math.round(totalPrice * 0.05)}
                                </Typography>
                            </Box>

                            <CustomButton
                                fullWidth
                                size="large"
                                loading={loading}
                                onClick={handlePlaceOrder}
                            >
                                Place Order 🍛
                            </CustomButton>

                            <Button
                                fullWidth
                                variant="outlined"
                                sx={{ mt: 1.5 }}
                                onClick={() => navigate('/menu')}
                            >
                                Add More Items
                            </Button>
                        </Paper>
                    </Box>
                </Box>
            </Container>

            {/* Success Snackbar */}
            <Snackbar
                open={snackOpen}
                autoHideDuration={4000}
                onClose={() => setSnackOpen(false)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    onClose={() => setSnackOpen(false)}
                    severity="success"
                    variant="filled"
                    sx={{ borderRadius: 3, fontWeight: 600 }}
                >
                    🎉 Order placed successfully!
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default Orders;
