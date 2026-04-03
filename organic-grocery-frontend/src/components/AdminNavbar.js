import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function AdminNavbar() {
  const navigate = useNavigate();
  return (
    <AppBar position="static" sx={{ background: '#1f2937' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>Admin — GreenCart</Typography>
        <Button color="inherit" onClick={() => navigate('/admin')}>Dashboard</Button>
        <Button color="inherit" onClick={() => navigate('/admin/products')}>Products</Button>
        <Button color="inherit" onClick={() => navigate('/')}>Logout</Button>
      </Toolbar>
    </AppBar>
  );
}

export default AdminNavbar;
