import React, { useState, useContext } from "react";
import API from "../../api/api";
import Navbar from "../../components/Navbar";
import { Container, Paper, Typography, Button, TextField, Box, Rating, Alert } from "@mui/material";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Feedback() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [success, setSuccess] = useState(false);

  const submit = async () => {
    try {
      await API.post("/feedback/add", {
        userId: user?.userId,
        rating: rating,
        comment: comment
      });
      setSuccess(true);
      setTimeout(() => navigate('/orders'), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ background: '#f9fbf9', minHeight: '100vh' }}>
      <Navbar />
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <Paper sx={{ p: 5, borderRadius: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.05)', textAlign: 'center' }}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b5e20', mb: 2 }}>
              Rate Your Experience
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4 }}>
              How did you like the products in your recent order?
          </Typography>

          {success && <Alert severity="success" sx={{ mb: 3 }}>Thank you for your feedback!</Alert>}

          <Box sx={{ mb: 4 }}>
            <Rating
              value={rating}
              onChange={(e, newValue) => setRating(newValue)}
              size="large"
              sx={{ color: '#ffb400', fontSize: '3rem' }}
            />
          </Box>

          <TextField 
              fullWidth
              multiline
              rows={4}
              variant="outlined"
              placeholder="Tell us what you liked or what we can improve..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              sx={{ mb: 4, '& fieldset': { borderRadius: 3 } }}
          />

          <Button 
              variant="contained" 
              fullWidth
              disabled={success || !comment}
              onClick={submit}
              sx={{ 
                  borderRadius: 8, py: 1.5, fontWeight: 'bold', fontSize: '1rem',
                  background: "linear-gradient(45deg, #43a047 30%, #2e7d32 90%)"
              }}
          >
              Submit Feedback
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}

export default Feedback;
