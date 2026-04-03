import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../../api/api';
import { Container, TextField, Button, Typography, Paper, Box, MenuItem, Select, FormControl, InputLabel } from '@mui/material';

const Register = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState({ name: '', email: '', password: '', role: 'USER' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setUser({...user, [e.target.name]: e.target.value});
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await API.post('/auth/register', user);
            navigate('/login');
        } catch (err) {
            setError('Registration failed. Email might already exist.');
        }
    };

    return (
        <Container component="main" maxWidth="xs" sx={{ mt: 8 }}>
            <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 3 }}>
                <Typography component="h1" variant="h4" color="primary" sx={{ mb: 3, fontWeight: 'bold' }}>
                    Join GreenCart
                </Typography>
                {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}
                <Box component="form" onSubmit={handleRegister} sx={{ mt: 1 }}>
                    <TextField margin="normal" required fullWidth label="Full Name" name="name" autoFocus onChange={handleChange} />
                    <TextField margin="normal" required fullWidth label="Email Address" name="email" type="email" onChange={handleChange} />
                    <TextField margin="normal" required fullWidth label="Password" name="password" type="password" onChange={handleChange} />
                    
                    <FormControl fullWidth margin="normal">
                        <InputLabel>Account Type</InputLabel>
                        <Select name="role" value={user.role} label="Account Type" onChange={handleChange}>
                            <MenuItem value="USER">Customer</MenuItem>
                            <MenuItem value="ADMIN">Store Admin</MenuItem>
                        </Select>
                    </FormControl>

                    <Button type="submit" fullWidth variant="contained" color="success" sx={{ mt: 3, mb: 2, py: 1.5 }}>
                        Register
                    </Button>
                    <Box textAlign="center">
                        <Link to="/login" style={{ textDecoration: 'none', color: '#2e7d32' }}>
                            Already have an account? Sign In
                        </Link>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
};

export default Register;
