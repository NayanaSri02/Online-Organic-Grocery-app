import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../../api/api';
import { AuthContext } from '../../context/AuthContext';
import { Container, TextField, Button, Typography, Paper, Box } from '@mui/material';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setCredentials({...credentials, [e.target.name]: e.target.value});
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post('/auth/login', credentials);
            const data = res.data; // token, userId, email, name, role
            
            login({
                userId: data.userId,
                name: data.name,
                email: data.email,
                role: data.role
            }, data.token);

            if (data.role === 'ADMIN') {
                navigate('/admin');
            } else {
                navigate('/');
            }
        } catch (err) {
            setError('Invalid email or password');
        }
    };

    return (
        <Container component="main" maxWidth="xs" sx={{ mt: 8 }}>
            <Paper elevation={3} sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 3 }}>
                <Typography component="h1" variant="h4" color="primary" sx={{ mb: 3, fontWeight: 'bold' }}>
                    GreenCart Login
                </Typography>
                {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}
                <Box component="form" onSubmit={handleLogin} sx={{ mt: 1 }}>
                    <TextField
                        margin="normal" required fullWidth
                        label="Email Address" name="email" autoFocus
                        onChange={handleChange}
                    />
                    <TextField
                        margin="normal" required fullWidth
                        label="Password" name="password" type="password"
                        onChange={handleChange}
                    />
                    <Button type="submit" fullWidth variant="contained" color="success" sx={{ mt: 3, mb: 2, py: 1.5 }}>
                        Sign In
                    </Button>
                    <Box textAlign="center">
                        <Link to="/register" style={{ textDecoration: 'none', color: '#2e7d32' }}>
                            Don't have an account? Sign Up
                        </Link>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
};

export default Login;
