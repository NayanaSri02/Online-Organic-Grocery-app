import { useEffect, useState } from "react";
import API from "../../api/api";
import Navbar from "../../components/Navbar";
import ProductCard from "../../components/ProductCard";
import { Grid, Container, TextField, Box } from "@mui/material";

function UserDashboard() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    API.get("/products/all")
      .then(res => setProducts(res.data))
      .catch(() => {
        // fallback mock for demo if backend not available
        setProducts([
          { id: 1, name: "Organic Apples", price: 120, category: "Fruits" },
          { id: 2, name: "Fresh Spinach", price: 40, category: "Vegetables" },
          { id: 3, name: "Raw Honey", price: 250, category: "Pantry" }
        ]);
      });
  }, []);

  const addToCart = (product) => {
    // optimistic local cart update so UI feels snappy
    const cart = JSON.parse(localStorage.getItem("gc_cart") || "[]");
    const existing = cart.find(c => c.id === product.id);
    if (existing) existing.quantity += 1; else cart.push({ ...product, quantity: 1 });
    localStorage.setItem("gc_cart", JSON.stringify(cart));

    // attempt API call, but don't block UX
    API.post("/cart/add", {
      userId: 1,
      productId: product.id,
      quantity: 1,
      price: product.price
    }).catch(()=>{});

    alert("Added to basket");
  };

  const filtered = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || (p.category || "").toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <Navbar />
      <Container sx={{ mt: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <h2>Shop Fresh — Big Basket</h2>
          <TextField label="Search products or categories" variant="outlined" size="small" value={query} onChange={(e)=>setQuery(e.target.value)} />
        </Box>

        <Grid container justifyContent="center">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} addToCart={addToCart}/>
          ))}
        </Grid>
      </Container>
    </div>
  );
}

export default UserDashboard;
