import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { user } = useContext(AuthContext);
    const [cartItems, setCartItems] = useState([]);

    const fetchCart = async () => {
        if (user && user.role === 'USER') {
            try {
                const res = await axios.get(`http://localhost:8080/cart/${user.userId}`);
                setCartItems(res.data);
            } catch (err) {
                console.error("Error fetching cart", err);
            }
        }
    };

    useEffect(() => {
        fetchCart();
    }, [user]);

    const addToCart = async (productId, quantity = 1) => {
        if (!user) return alert("Please login first");
        try {
            await axios.post('http://localhost:8080/cart/add', {
                userId: user.userId,
                productId,
                quantity
            });
            fetchCart();
        } catch (err) {
            console.error("Failed to add to cart", err);
        }
    };

    const removeFromCart = async (id) => {
        try {
            await axios.delete(`http://localhost:8080/cart/${id}`);
            fetchCart();
        } catch (err) {
            console.error(err);
        }
    };

    const clearCart = async () => {
        if (!user) return;
        try {
            await axios.delete(`http://localhost:8080/cart/clear/${user.userId}`);
            setCartItems([]);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <CartContext.Provider value={{ cartItems, fetchCart, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
