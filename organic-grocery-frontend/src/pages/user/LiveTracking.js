import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/api";
import Navbar from "../../components/Navbar";
import { 
    Container, Paper, Typography, Box, Stepper, Step, StepLabel, 
    Divider, Alert, Button, Dialog, DialogTitle, DialogContent, DialogActions, Slide 
} from "@mui/material";
import { AuthContext } from "../../context/AuthContext";

function LiveTracking() {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [showFeedbackModal, setShowFeedbackModal] = useState(false);

    const steps = ['PLACED', 'SHIPPED', 'OUT FOR DELIVERY', 'DELIVERED'];

    const fetchData = async () => {
        try {
            // Fetch order and products in parallel
            const [orderRes, productsRes] = await Promise.all([
                API.get(`/orders/user/${user.userId}`),
                API.get('/products/all')
            ]);
            
            setProducts(productsRes.data);
            const foundOrder = orderRes.data.find(o => o.id === parseInt(id));
            if (foundOrder) {
                setOrder(foundOrder);
                if (foundOrder.status === 'DELIVERED') {
                    // Check if feedback wasn't already dismissed
                    if (!sessionStorage.getItem(`feedback_prompted_${foundOrder.id}`)) {
                        setShowFeedbackModal(true);
                        sessionStorage.setItem(`feedback_prompted_${foundOrder.id}`, 'true');
                    }
                }
            } else {
                setError("Order not found.");
            }
        } catch (err) {
            console.error(err);
            setError("Failed to fetch order details.");
        }
    };

    useEffect(() => {
        if (user) {
            fetchData();
            // Poll for live tracking updates every 5 seconds
            const interval = setInterval(fetchData, 5000);
            return () => clearInterval(interval);
        }
    }, [user, id]);

    const getStepForStatus = (status) => {
        const idx = steps.indexOf(status?.toUpperCase());
        return idx >= 0 ? idx : 0;
    };

    const getProductName = (productId) => {
        const prod = products.find(p => p.id === productId);
        return prod ? prod.name : `Product #${productId}`;
    };

    if (error) {
        return (
            <Box sx={{ background: '#f9fbf9', minHeight: '100vh' }}>
                <Navbar />
                <Container maxWidth="md" sx={{ mt: 6, textAlign: 'center' }}>
                    <Alert severity="error">{error}</Alert>
                    <Button sx={{ mt: 2 }} onClick={() => navigate('/orders')}>Go to Orders</Button>
                </Container>
            </Box>
        );
    }

    if (!order) return <Box sx={{ background: '#f9fbf9', minHeight: '100vh' }}><Navbar /></Box>;

    return (
        <Box sx={{ background: '#f9fbf9', minHeight: '100vh', pb: 10 }}>
            <Navbar />
            <Slide direction="up" in={true} timeout={600}>
            <Container maxWidth="md" sx={{ mt: 6 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b5e20', mb: 4 }}>Live Order Tracking</Typography>

                <Paper sx={{ p: 4, mb: 4, borderRadius: 4, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Box>
                            <Typography variant="h5" sx={{ fontWeight: 800 }}>Order #{order.id}</Typography>
                            <Typography color="text.secondary">Delivery Address: {order.address}</Typography>
                            <Typography color="text.secondary">Payment Method: {order.paymentMethod}</Typography>
                        </Box>
                        <Box sx={{ textAlign: 'right' }}>
                            <Typography variant="h6" sx={{ color: '#2e7d32', fontWeight: 800 }}>₹{order.totalAmount.toFixed(2)}</Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>Items</Typography>
                    {order.items && order.items.map((item, idx) => (
                        <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography>{getProductName(item.product.id)}  x {item.quantity}</Typography>
                            <Typography fontWeight={600}>₹{(item.price * item.quantity).toFixed(2)}</Typography>
                        </Box>
                    ))}

                    <Divider sx={{ my: 3 }} />

                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>Tracking Status: <span style={{ color: '#43a047' }}>{order.status}</span></Typography>

                    <Stepper activeStep={getStepForStatus(order.status)} alternativeLabel>
                        {steps.map((label) => (
                            <Step key={label}>
                                <StepLabel StepIconProps={{ sx: { '&.Mui-active': { color: '#43a047' }, '&.Mui-completed': { color: '#43a047' } } }}>{label}</StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                </Paper>
            </Container>
            </Slide>

            {/* Feedback Modal */}
            <Dialog open={showFeedbackModal} onClose={() => setShowFeedbackModal(false)} PaperProps={{ sx: { borderRadius: 4, p: 2 } }}>
                <DialogTitle sx={{ fontWeight: 800, color: '#2e7d32' }}>Order Delivered! 🌿</DialogTitle>
                <DialogContent>
                    <Typography>Your order #{order.id} has been delivered. Would you like to share your feedback?</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setShowFeedbackModal(false)} color="inherit">Later</Button>
                    <Button 
                        variant="contained" 
                        color="success" 
                        sx={{ borderRadius: 8 }} 
                        onClick={() => {
                            setShowFeedbackModal(false);
                            navigate('/feedback');
                        }}
                    >
                        Give Feedback
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}

export default LiveTracking;
