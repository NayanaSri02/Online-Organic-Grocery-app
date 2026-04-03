import React, { useState, useContext } from "react";
import Navbar from "../../components/Navbar";
import { Container, Typography, Box, Tabs, Tab, Button } from "@mui/material";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

import ManageProducts from "./ManageProducts";
import ManageOrders from "./ManageOrders";
import ManageUsers from "./ManageUsers";
import ViewFeedback from "./ViewFeedback";

function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tabIndex, setTabIndex] = useState(0);

  if (!user || user.role !== 'ADMIN') {
      return (
          <Box sx={{ textAlign: 'center', mt: 10 }}>
              <Typography variant="h5">Access Denied</Typography>
              <Button onClick={() => navigate('/')}>Go to Store</Button>
          </Box>
      );
  }

  const handleTabChange = (event, newIndex) => {
      setTabIndex(newIndex);
  };

  return (
    <Box sx={{ background: '#f9fbf9', minHeight: '100vh', pb: 8 }}>
      <Navbar />
      
      <Container sx={{ mt: 6 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: '#1b5e20', mb: 1 }}>Admin Dashboard</Typography>
          <Typography color="text.secondary" sx={{ mb: 4 }}>Manage operations for GreenCart.</Typography>

          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
              <Tabs value={tabIndex} onChange={handleTabChange} textColor="success" indicatorColor="success">
                  <Tab label="Products" sx={{ fontWeight: 'bold' }} />
                  <Tab label="Orders" sx={{ fontWeight: 'bold' }} />
                  <Tab label="Users" sx={{ fontWeight: 'bold' }} />
                  <Tab label="Feedback" sx={{ fontWeight: 'bold' }} />
              </Tabs>
          </Box>

          <Box>
              {tabIndex === 0 && <ManageProducts />}
              {tabIndex === 1 && <ManageOrders />}
              {tabIndex === 2 && <ManageUsers />}
              {tabIndex === 3 && <ViewFeedback />}
          </Box>
      </Container>
    </Box>
  );
}

export default AdminDashboard;
