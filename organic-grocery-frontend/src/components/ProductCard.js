import React, { useState } from 'react';
import { Card, CardContent, Typography, Button, CardMedia, CardActions, Box, IconButton, Fade } from "@mui/material";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Add, Remove } from '@mui/icons-material';

function ProductCard({ product, addToCart }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <Fade in={true} timeout={500}>
    <Card sx={{ 
        width: 280, 
        margin: 2, 
        borderRadius: 4, 
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 12px 24px rgba(0,0,0,0.1)'
        }
    }}>
      <Box sx={{ position: 'relative' }}>
          <CardMedia
            component="img"
            height="200"
            image={(product.imageUrl && product.imageUrl.trim() !== "") ? product.imageUrl : "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400"}
            alt={product.name}
          />
          <Box sx={{ 
              position: 'absolute', top: 12, right: 12, 
              background: 'rgba(255,255,255,0.9)', 
              padding: '4px 12px', 
              borderRadius: 16,
              fontWeight: 'bold',
              color: '#2e7d32',
              fontSize: '0.8rem'
          }}>
              {product.category}
          </Box>
      </Box>
      <CardContent sx={{ pb: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>{product.name}</Typography>
        {product.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, minHeight: 40, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {product.description}
          </Typography>
        )}
        <Typography sx={{ mt: 1, fontWeight: 800, fontSize: '1.2rem', color: '#1b5e20' }}>₹{product.price.toFixed(2)}</Typography>
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Box sx={{ display: 'flex', width: '100%', gap: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', background: '#f1f8e9', borderRadius: 8 }}>
                <IconButton size="small" onClick={() => setQuantity(q => Math.max(1, q - 1))} disabled={quantity <= 1}>
                    <Remove fontSize="small" />
                </IconButton>
                <Typography sx={{ minWidth: 16, textAlign: 'center', fontWeight: 'bold' }}>{quantity}</Typography>
                <IconButton size="small" onClick={() => setQuantity(q => q + 1)}>
                    <Add fontSize="small" />
                </IconButton>
            </Box>
            <Button
              fullWidth
              variant="contained"
              startIcon={<ShoppingCartIcon />}
              sx={{ 
                  borderRadius: 8, 
                  background: "linear-gradient(45deg, #43a047 30%, #2e7d32 90%)",
                  textTransform: 'none',
                  fontWeight: 'bold',
                  boxShadow: '0 4px 6px rgba(46, 125, 50, 0.25)',
                  fontSize: '0.9rem'
              }}
              onClick={() => {
                  addToCart(product.id, quantity);
                  setQuantity(1); // Reset after adding
              }}
            >
              Add
            </Button>
        </Box>
      </CardActions>
    </Card>
    </Fade>
  );
}

export default ProductCard;
