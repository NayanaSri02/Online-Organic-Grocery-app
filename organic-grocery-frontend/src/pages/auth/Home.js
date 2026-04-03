import React, { useState, useEffect, useContext } from "react";
import API from "../../api/api";
import Navbar from "../../components/Navbar";
import ProductCard from "../../components/ProductCard";
import { CartContext } from "../../context/CartContext";
import { Container, Typography, Grid, TextField, Box, Chip } from "@mui/material";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const { addToCart } = useContext(CartContext);

  const categories = ["All", "Fruits", "Vegetables", "Dairy", "Bakery"];

  useEffect(() => {
    fetchProducts();
  }, [category]);

  const fetchProducts = async () => {
    try {
      let url = "/products/all";
      if (category !== "All") {
        url = `/products/category?category=${category}`;
      }
      const res = await API.get(url);
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <Box sx={{ background: '#f9fbf9', minHeight: '100vh' }}>
      <Navbar />
      
      {/* Hero Section */}
      <Box sx={{ 
          background: 'linear-gradient(rgba(46, 125, 50, 0.8), rgba(46, 125, 50, 0.8)), url("https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200") no-repeat center center',
          backgroundSize: 'cover',
          color: 'white',
          py: 8,
          textAlign: 'center'
      }}>
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2 }}>Fresh & Organic</Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>Delivered straight from the farm to your doorstep.</Typography>
          
          <Container maxWidth="md">
            <TextField 
                fullWidth 
                variant="outlined" 
                placeholder="Search products..." 
                value={search}
                onChange={e => setSearch(e.target.value)}
                sx={{ 
                    background: 'white', 
                    borderRadius: 2, 
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    '& fieldset': { border: 'none' }
                }}
            />
          </Container>
      </Box>

      <Container sx={{ py: 6 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 4, overflowX: 'auto', pb: 1 }}>
            {categories.map(cat => (
                <Chip 
                    key={cat} 
                    label={cat} 
                    onClick={() => setCategory(cat)}
                    color={category === cat ? "success" : "default"}
                    sx={{ fontSize: '1rem', py: 2, px: 1, cursor: 'pointer', fontWeight: 600 }}
                />
            ))}
        </Box>

        <Grid container spacing={4} justifyContent="center">
            {filteredProducts.map(product => (
                <Grid item key={product.id}>
                    <ProductCard product={product} addToCart={addToCart} />
                </Grid>
            ))}
            {filteredProducts.length === 0 && (
                <Typography variant="h6" sx={{ mt: 8, color: '#777' }}>No products found.</Typography>
            )}
        </Grid>
      </Container>
    </Box>
  );
}

export default Home;
