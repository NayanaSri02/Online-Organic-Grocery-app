import React, { useContext } from 'react';
import { AppBar, Toolbar, Typography, Button, Badge, Box } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);

  const handleLogout = () => {
      logout();
      navigate('/');
  };

  return (
    <AppBar position="sticky" sx={{ background: "#ffffff", color: '#333', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
      <Toolbar>
        <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 800, color: '#2e7d32', cursor: 'pointer' }} onClick={() => navigate("/")}>
          🌿 GreenCart
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Button color="inherit" onClick={() => navigate("/")}>Store</Button>
            
            {user && user.role === 'ADMIN' && (
                <Button color="inherit" onClick={() => navigate("/admin")}>Dashboard</Button>
            )}

            {user && user.role === 'USER' && (
                <>
                    <Button color="inherit" onClick={() => navigate("/orders")}>My Orders</Button>
                    <Button color="inherit" onClick={() => navigate("/cart")}>
                        <Badge badgeContent={cartItems?.length || 0} color="success">
                            <ShoppingCartIcon />
                        </Badge>
                    </Button>
                </>
            )}

            {user ? (
                <Button variant="outlined" color="success" onClick={handleLogout} sx={{ borderRadius: 20 }}>
                    Logout
                </Button>
            ) : (
                <>
                    <Button color="inherit" onClick={() => navigate("/login")}>Login</Button>
                    <Button variant="contained" color="success" sx={{ borderRadius: 20 }} onClick={() => navigate("/register")}>
                        Sign Up
                    </Button>
                </>
            )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
