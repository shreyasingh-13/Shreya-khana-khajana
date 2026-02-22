import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CART_KEY } from '../utils/constants';

const CartContext = createContext(null);

/**
 * CartProvider – manages cart state globally.
 * Cart is persisted in localStorage so it survives page refresh.
 */
export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [orderHistory, setOrderHistory] = useState([]);

    // Load cart from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem(CART_KEY);
        if (saved) setCartItems(JSON.parse(saved));
        const orders = localStorage.getItem('skk_orders');
        if (orders) setOrderHistory(JSON.parse(orders));
    }, []);

    // Persist cart to localStorage on every change
    useEffect(() => {
        localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    }, [cartItems]);

    /** Add item to cart, or increase quantity if already there */
    const addToCart = useCallback((item) => {
        setCartItems((prev) => {
            const existing = prev.find((i) => i.id === item.id);
            if (existing) {
                return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...item, quantity: 1 }];
        });
    }, []);

    /** Remove item from cart entirely */
    const removeFromCart = useCallback((itemId) => {
        setCartItems((prev) => prev.filter((i) => i.id !== itemId));
    }, []);

    /** Increase item quantity */
    const increaseQty = useCallback((itemId) => {
        setCartItems((prev) =>
            prev.map((i) => i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i)
        );
    }, []);

    /** Decrease item quantity – removes if quantity reaches 0 */
    const decreaseQty = useCallback((itemId) => {
        setCartItems((prev) =>
            prev
                .map((i) => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i)
                .filter((i) => i.quantity > 0)
        );
    }, []);

    /** Clear the entire cart */
    const clearCart = useCallback(() => {
        setCartItems([]);
    }, []);

    /** Place order – moves cart to order history */
    const placeOrder = useCallback(() => {
        if (cartItems.length === 0) return;
        const order = {
            id: `SKK-${Date.now()}`,
            items: [...cartItems],
            total: cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0),
            status: 'Confirmed',
            placedAt: new Date().toISOString(),
        };
        const updatedHistory = [order, ...orderHistory];
        setOrderHistory(updatedHistory);
        localStorage.setItem('skk_orders', JSON.stringify(updatedHistory));
        clearCart();
        return order;
    }, [cartItems, orderHistory, clearCart]);

    // Computed values
    const totalItems = cartItems.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const value = {
        cartItems,
        orderHistory,
        totalItems,
        totalPrice,
        addToCart,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
        placeOrder,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

/**
 * Custom hook to consume Cart context.
 */
export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
    return ctx;
};

export default CartContext;
