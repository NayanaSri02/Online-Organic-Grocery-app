import React, { useEffect, useState } from "react";
import API from "../../api/api";
import { Paper, Typography, Table, TableHead, TableRow, TableCell, TableBody, MenuItem, Select, FormControl } from "@mui/material";

function ManageOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(()=>{
    loadOrders();
  },[]);

  const loadOrders = async () => {
    try {
      const res = await API.get("/orders/all");
      setOrders(res.data);
    } catch (err) {
      console.error("Error loading orders:", err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/orders/update/${id}?status=${status}`);
      loadOrders();
    } catch (err) {
      console.error("Error updating order:", err);
    }
  };

  return (
    <Paper sx={{ p: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Manage Customer Orders</Typography>
      <Table>
          <TableHead>
              <TableRow sx={{ background: '#f1f8e9' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>Order ID</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>User ID</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Amount</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Payment</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Current Status</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Update Status</TableCell>
              </TableRow>
          </TableHead>
          <TableBody>
              {orders.map(o => (
                  <TableRow key={o.id}>
                      <TableCell>#{o.id}</TableCell>
                      <TableCell>{o.userId}</TableCell>
                      <TableCell>₹{o.totalAmount}</TableCell>
                      <TableCell>{o.paymentMethod}</TableCell>
                      <TableCell>
                          <Typography sx={{ color: o.status === 'DELIVERED' ? 'green' : 'orange', fontWeight: 'bold' }}>{o.status}</Typography>
                      </TableCell>
                      <TableCell>
                          <FormControl size="small">
                              <Select
                                  value={o.status || 'PLACED'}
                                  onChange={(e) => updateStatus(o.id, e.target.value)}
                                  sx={{ minWidth: 150 }}
                              >
                                  <MenuItem value="PLACED">Placed</MenuItem>
                                  <MenuItem value="SHIPPED">Shipped</MenuItem>
                                  <MenuItem value="OUT FOR DELIVERY">Out For Delivery</MenuItem>
                                  <MenuItem value="DELIVERED">Delivered</MenuItem>
                              </Select>
                          </FormControl>
                      </TableCell>
                  </TableRow>
              ))}
          </TableBody>
      </Table>
    </Paper>
  );
}

export default ManageOrders;
