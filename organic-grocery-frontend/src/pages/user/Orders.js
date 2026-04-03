import React, { useEffect, useState, useContext } from "react";
import API from "../../api/api";
import Navbar from "../../components/Navbar";
import { Container, Paper, Typography, Button, Box, Stepper, Step, StepLabel, Divider, Alert, Fade } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

function Orders() {
  const [orders, setOrders] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (user) {
        API.get(`/orders/user/${user.userId}`).then(res => setOrders(res.data)).catch(err => console.error(err));
    }
  }, [user]);

  const steps = ['PLACED', 'SHIPPED', 'OUT FOR DELIVERY', 'DELIVERED'];

  const getStepForStatus = (status) => {
      const idx = steps.indexOf(status?.toUpperCase());
      return idx >= 0 ? idx : 0;
  };

  return (
    <Box sx={{ background: '#f9fbf9', minHeight: '100vh', pb: 10 }}>
      <Navbar />
      <Fade in={true} timeout={800}>
      <Container maxWidth="md" sx={{ mt: 6 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b5e20', mb: 4 }}>My Orders</Typography>

        {location.state?.successMessage && (
            <Alert severity="success" sx={{ mb: 3 }}>
                {location.state.successMessage}
            </Alert>
        )}

        {orders.length === 0 && (
            <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 4 }}>
                <Typography color="text.secondary">No orders found.</Typography>
            </Paper>
        )}

        {orders.map(o => (
          <Paper key={o.id} sx={{ p: 4, mb: 4, borderRadius: 4, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>Order #{o.id}</Typography>
                  <Typography color="text.secondary" sx={{ fontSize: '0.9rem' }}>Delivery Address: {o.address}</Typography>
              </Box>
              <Typography variant="h6" sx={{ color: '#2e7d32', fontWeight: 800 }}>₹{o.totalAmount.toFixed(2)}</Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Stepper activeStep={getStepForStatus(o.status)} alternativeLabel>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel StepIconProps={{ sx: { '&.Mui-active': { color: '#43a047' }, '&.Mui-completed': { color: '#43a047' } } }}>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>

            <Divider sx={{ my: 3 }} />

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button 
                variant="outlined" 
                color="success" 
                sx={{ borderRadius: 8, fontWeight: 'bold' }} 
                onClick={() => navigate(`/tracking/${o.id}`)}
              >
                Track Order
              </Button>
            </Box>
          </Paper>
        ))}
      </Container>
      </Fade>
    </Box>
  );
}

export default Orders;
