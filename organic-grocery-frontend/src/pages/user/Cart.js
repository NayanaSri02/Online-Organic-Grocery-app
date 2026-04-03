import React, { useContext, useState } from "react";
import Navbar from "../../components/Navbar";
import { Container, Grid, Paper, Typography, IconButton, Button, Box, Divider } from "@mui/material";
import { Add, Remove, Delete } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import API from "../../api/api";

function Cart() {
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  React.useEffect(() => {
      API.get('/products/all').then(res => setProducts(res.data)).catch(console.error);
  }, []);

  const getProductName = (pid) => {
      const p = products.find(prod => prod.id === pid);
      return p ? p.name : `Product #${pid}`;
  };

  const getProductImage = (pid) => {
      const p = products.find(prod => prod.id === pid);
      return (p && p.imageUrl && p.imageUrl.trim() !== '') ? p.imageUrl : "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200";
  };

  const total = cartItems.reduce((s,i) => s + (i.price * i.quantity), 0);

  const checkout = () => {
    navigate('/payment');
  };

  return (
    <Box sx={{ background: '#f9fbf9', minHeight: '100vh' }}>
      <Navbar />
      <Container sx={{ mt: 6 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b5e20', mb: 4 }}>
            Your Shopping Cart
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            {cartItems.length === 0 && (
                <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 4, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                    <Typography variant="h6" color="text.secondary">Your basket is empty.</Typography>
                    <Button variant="contained" color="success" onClick={() => navigate("/")} sx={{ mt: 2, borderRadius: 8 }}>
                        Continue Shopping
                    </Button>
                </Paper>
            )}

            {cartItems.map((item) => (
              <Paper key={item.id} sx={{ 
                  p: 2, mb: 2, display: 'flex', alignItems: 'center', 
                  borderRadius: 4, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' 
              }}>
                <Box sx={{ width: 120, height: 100, mr: 3 }}>
                  <img src={getProductImage(item.productId)} 
                       alt="Product" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8 }} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>{getProductName(item.productId)}</Typography>
                  <Typography sx={{ color: '#2e7d32', fontWeight: 600, mt: 0.5 }}>₹{item.price.toFixed(2)}</Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', background: '#f1f8e9', borderRadius: 8, px: 1 }}>
                  <IconButton onClick={() => addToCart(item.productId, -1)} disabled={item.quantity <= 1}>
                      <Remove fontSize="small" />
                  </IconButton>
                  <Typography sx={{ mx: 2, fontWeight: 600 }}>{item.quantity}</Typography>
                  <IconButton onClick={() => addToCart(item.productId, 1)}>
                      <Add fontSize="small" />
                  </IconButton>
                </Box>
                <IconButton color="error" onClick={() => removeFromCart(item.id)} sx={{ ml: 2 }}>
                    <Delete />
                </IconButton>
              </Paper>
            ))}
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, borderRadius: 4, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Order Summary</Typography>
              <Divider sx={{ mb: 2 }} />
              
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography color="text.secondary">Items ({cartItems.length})</Typography>
                <Typography fontWeight={600}>₹{total.toFixed(2)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography color="text.secondary">Delivery</Typography>
                <Typography fontWeight={600}>Free</Typography>
              </Box>
              
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>Total</Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#2e7d32' }}>₹{total.toFixed(2)}</Typography>
              </Box>

              <Button 
                  variant="contained" 
                  fullWidth 
                  disabled={cartItems.length === 0}
                  sx={{ 
                      py: 1.5, borderRadius: 8, fontWeight: 'bold', fontSize: '1rem',
                      background: "linear-gradient(45deg, #43a047 30%, #2e7d32 90%)",
                      boxShadow: '0 4px 6px rgba(46, 125, 50, 0.25)'
                  }} 
                  onClick={checkout}
              >
                  Proceed to Checkout
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Cart;
