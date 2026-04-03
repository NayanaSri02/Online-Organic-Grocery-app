import React, { useState, useContext } from "react";
import Navbar from "../../components/Navbar";
import API from "../../api/api";
import { 
    Container, Paper, Typography, Button, Box, TextField, 
    Divider, Alert, CircularProgress, Dialog, DialogContent, Fade, LinearProgress,
    Radio, RadioGroup, FormControlLabel, FormControl
} from "@mui/material";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";

function Payment() {
  const { cartItems, clearCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("ONLINE");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Animation States
  const [showUpiModal, setShowUpiModal] = useState(false);
  const [upiStep, setUpiStep] = useState(0); // 0: Waiting for scan, 1: Processing, 2: Success
  
  const total = cartItems.reduce((s,i) => s + (i.price * i.quantity), 0);

  const handlePlaceOrder = async () => {
    if (!address) {
        setError("Shipping address is required.");
        return;
    }
    setError("");

    if (paymentMethod === 'ONLINE') {
        setShowUpiModal(true);
        setUpiStep(0);
        
        // Mock the user scanning and paying after 2.5 seconds
        setTimeout(() => {
            setUpiStep(1); // switch to processing
            finalizeOrder(paymentMethod);
        }, 2500);
    } else {
        setLoading(true);
        finalizeOrder(paymentMethod);
    }
  };

  const finalizeOrder = async (method) => {
    try {
        const orderData = {
            userId: user.userId,
            totalAmount: total,
            status: "PLACED",
            paymentMethod: method,
            address: address,
            items: cartItems.map(item => ({
                product: { id: item.productId },
                quantity: item.quantity,
                price: item.price
            }))
        };

        const res = await API.post(`/orders/place`, orderData);
        if (res.data && res.data.id) {
            await clearCart();
            
            if (method === 'ONLINE') {
                setUpiStep(2); // Success animation
                setTimeout(() => {
                    setShowUpiModal(false);
                    navigate(`/tracking/${res.data.id}`);
                }, 2000);
            } else {
                setLoading(false);
                navigate(`/tracking/${res.data.id}`);
            }
        } else {
            throw new Error("Invalid response from server");
        }
    } catch (err) {
        console.error(err);
        setShowUpiModal(false);
        setError(err.response?.data || "Failed to place order. Please try again.");
        setLoading(false);
    }
  };

  if (cartItems.length === 0) {
      return (
          <Box sx={{ background: '#f9fbf9', minHeight: '100vh' }}>
              <Navbar />
              <Container sx={{ mt: 8, textAlign: 'center' }}>
                  <Typography variant="h5">Your cart is empty.</Typography>
                  <Button sx={{ mt: 2 }} onClick={() => navigate('/')}>Go Back to Store</Button>
              </Container>
          </Box>
      );
  }

  return (
    <Box sx={{ background: '#f9fbf9', minHeight: '100vh' }}>
      <Navbar />
      <Fade in={true} timeout={800}>
      <Container maxWidth="sm" sx={{ mt: 6 }}>
        <Paper sx={{ p: 4, borderRadius: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b5e20', mb: 1 }}>Checkout</Typography>
          <Typography color="text.secondary" sx={{ mb: 4 }}>Complete your order securely.</Typography>

          {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Shipping Detail</Typography>
          <TextField 
              fullWidth 
              variant="outlined" 
              multiline rows={3} 
              placeholder="123 Green Avenue, NY"
              value={address}
              onChange={(e) => { setAddress(e.target.value); setError(""); }}
              sx={{ mb: 4 }}
          />

          <Divider sx={{ mb: 3 }} />

          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Order Total</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3, background: '#f1f8e9', p: 2, borderRadius: 2 }}>
            <Typography sx={{ fontWeight: 600 }}>Total items: {cartItems.length}</Typography>
            <Typography sx={{ fontWeight: 800, color: '#2e7d32', fontSize: '1.2rem' }}>₹{total.toFixed(2)}</Typography>
          </Box>

          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>Payment Method</Typography>
          
          <FormControl component="fieldset" sx={{ width: '100%', mb: 3 }}>
            <RadioGroup
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
            >
                <Paper variant="outlined" sx={{ mb: 2, p: 2, borderRadius: 2, borderColor: paymentMethod === 'ONLINE' ? '#4caf50' : '#e0e0e0', cursor: 'pointer' }} onClick={() => setPaymentMethod('ONLINE')}>
                    <FormControlLabel value="ONLINE" control={<Radio color="success" />} label={<Typography fontWeight={600}>Pay Online (GPay/PhonePe)</Typography>} />
                </Paper>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, borderColor: paymentMethod === 'COD' ? '#4caf50' : '#e0e0e0', cursor: 'pointer' }} onClick={() => setPaymentMethod('COD')}>
                    <FormControlLabel value="COD" control={<Radio color="success" />} label={<Typography fontWeight={600}>Cash on Delivery</Typography>} />
                </Paper>
            </RadioGroup>
          </FormControl>

          <Button 
              variant="contained" 
              size="large"
              fullWidth
              disabled={loading}
              onClick={handlePlaceOrder}
              sx={{ borderRadius: 8, py: 1.5, fontWeight: 'bold', background: "linear-gradient(45deg, #43a047 30%, #2e7d32 90%)", color: '#fff' }}
          >
              {loading ? <CircularProgress size={24} color="inherit" /> : `Place Order`}
          </Button>

        </Paper>
      </Container>
      </Fade>

      {/* UPI Payment Modal */}
      <Dialog 
        open={showUpiModal} 
        PaperProps={{ sx: { borderRadius: 4, p: 2, textAlign: 'center', minWidth: 320 } }}
      >
          <DialogContent>
              {upiStep === 0 && (
                  <Fade in={true}>
                      <Box>
                          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>GPay / PhonePe</Typography>
                          <QrCode2Icon sx={{ fontSize: 120, mb: 2, color: '#444' }} />
                          <Typography color="text.secondary">Scan QR from your UPI app...</Typography>
                          <LinearProgress sx={{ mt: 3, borderRadius: 2 }} />
                      </Box>
                  </Fade>
              )}
              {upiStep === 1 && (
                  <Fade in={true}>
                      <Box sx={{ py: 4 }}>
                          <CircularProgress color="success" size={60} thickness={5} />
                          <Typography variant="h6" sx={{ fontWeight: 700, mt: 3, color: '#2e7d32' }}>Processing Payment...</Typography>
                          <Typography color="text.secondary" sx={{ mt: 1 }}>Please do not close this window.</Typography>
                      </Box>
                  </Fade>
              )}
              {upiStep === 2 && (
                  <Fade in={true}>
                      <Box sx={{ py: 4 }}>
                          <CheckCircleOutlineIcon sx={{ fontSize: 80, color: '#4caf50', mb: 2 }} />
                          <Typography variant="h5" sx={{ fontWeight: 800, color: '#2e7d32' }}>Payment Successful!</Typography>
                          <Typography color="text.secondary" sx={{ mt: 1 }}>Redirecting to your orders...</Typography>
                      </Box>
                  </Fade>
              )}
          </DialogContent>
      </Dialog>
    </Box>
  );
}

export default Payment;
