import React, { useState, useEffect } from "react";
import API from "../../api/api";
import { Paper, Typography, Box, TextField, Button, Grid, Table, TableHead, TableRow, TableCell, TableBody, IconButton } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

function ManageProducts() {
  const [product, setProduct] = useState({ name: '', price: '', quantity: '', category: '', imageUrl: '', description: '' });
  const [products, setProducts] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => { loadProducts(); }, []);

  const loadProducts = async () => {
      const res = await API.get("/products/all");
      setProducts(res.data);
  };

  const saveProduct = async (e) => {
    e.preventDefault();
    if (isEditing) {
        await API.put(`/products/update/${editId}`, product);
        setIsEditing(false);
        setEditId(null);
    } else {
        await API.post("/products/add", product);
    }
    setProduct({ name: '', price: '', quantity: '', category: '', imageUrl: '', description: '' });
    loadProducts();
  };

  const handleEdit = (p) => {
      setProduct({ name: p.name, price: p.price, quantity: p.quantity, category: p.category, imageUrl: p.imageUrl || '', description: p.description || '' });
      setIsEditing(true);
      setEditId(p.id);
  };

  const del = async (id) => {
      await API.delete(`/products/${id}`);
      loadProducts();
  };

  return (
    <Box>
      <Paper sx={{ p: 4, mb: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>{isEditing ? 'Edit Product' : 'Add New Product'}</Typography>
        <Box component="form" onSubmit={saveProduct}>
            <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                    <TextField fullWidth required label="Product Name" value={product.name} onChange={(e)=>setProduct({...product,name:e.target.value})}/>
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField fullWidth required label="Category" value={product.category} onChange={(e)=>setProduct({...product,category:e.target.value})}/>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <TextField fullWidth required label="Price (₹)" type="number" inputProps={{step:"0.01"}} value={product.price} onChange={(e)=>setProduct({...product,price:e.target.value})}/>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <TextField fullWidth required label="Quantity" type="number" value={product.quantity} onChange={(e)=>setProduct({...product,quantity:e.target.value})}/>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <TextField fullWidth label="Image URL (Optional)" value={product.imageUrl} onChange={(e)=>setProduct({...product,imageUrl:e.target.value})}/>
                </Grid>
                <Grid item xs={12}>
                    <TextField fullWidth multiline rows={2} label="Description (Optional)" value={product.description} onChange={(e)=>setProduct({...product,description:e.target.value})}/>
                </Grid>
                <Grid item xs={12} sx={{ display: 'flex', gap: 2 }}>
                    <Button type="submit" variant="contained" color="success" sx={{ py: 1.5, px: 4, borderRadius: 8, fontWeight: 'bold' }}>
                        {isEditing ? 'Update Product' : 'Save Product'}
                    </Button>
                    {isEditing && (
                        <Button variant="outlined" color="error" sx={{ py: 1.5, px: 4, borderRadius: 8, fontWeight: 'bold' }} onClick={() => {
                            setIsEditing(false); setEditId(null); setProduct({ name: '', price: '', quantity: '', category: '', imageUrl: '', description: '' });
                        }}>
                            Cancel Edit
                        </Button>
                    )}
                </Grid>
            </Grid>
        </Box>
      </Paper>

      <Paper sx={{ p: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Existing Products</Typography>
        <Table>
            <TableHead>
                <TableRow sx={{ background: '#f1f8e9' }}>
                    <TableCell sx={{ fontWeight: 'bold' }}>ID</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Category</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Price</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {products.map(p => (
                    <TableRow key={p.id}>
                        <TableCell>{p.id}</TableCell>
                        <TableCell>{p.name}</TableCell>
                        <TableCell>{p.category}</TableCell>
                        <TableCell>₹{p.price}</TableCell>
                        <TableCell>
                            <IconButton color="primary" onClick={() => handleEdit(p)}><EditIcon /></IconButton>
                            <IconButton color="error" onClick={() => del(p.id)}><DeleteIcon /></IconButton>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}

export default ManageProducts;
