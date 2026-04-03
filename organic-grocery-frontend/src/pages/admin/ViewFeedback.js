import React, { useEffect, useState } from "react";
import API from "../../api/api";
import { Paper, Typography, Box, Rating, Divider } from "@mui/material";

function ViewFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadFeedback();
    loadUsers();
  },[]);

  const loadUsers = async () => {
    try {
      const res = await API.get("/users/all");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const getUserName = (userId) => {
    const user = users.find(u => u.id === userId);
    return user ? user.name : `User #${userId}`;
  };

  const loadFeedback = async () => {
    try {
      const res = await API.get("/feedback/all");
      setFeedbacks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box>
      {feedbacks.length === 0 && <Typography>No feedback collected yet.</Typography>}
      {feedbacks.map(f => (
        <Paper key={f.id} sx={{ p: 3, mb: 3, borderRadius: 3, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
           <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ fontWeight: 'bold', color: '#1b5e20' }}>{getUserName(f.userId)}</Typography>
              <Rating value={f.rating} readOnly />
           </Box>
           <Divider sx={{ my: 1 }} />
           <Typography sx={{ mt: 1 }}>{f.comment}</Typography>
        </Paper>
      ))}
    </Box>
  );
}

export default ViewFeedback;
