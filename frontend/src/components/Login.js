import React, { useState } from 'react';
import { Container, TextField, Button, Typography } from '@material-ui/core';
import api, { setAuthToken } from '../api';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../AuthContext';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const history = useHistory();
  const { login } = useAuth();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/api/auth/login', form);
      const { token, user } = res.data;
      if (token) {
        setAuthToken(token);
        login(token, user);
      }
      alert('Login successful');
      history.push('/');
    } catch (err) {
      const msg = err && err.response && err.response.data && err.response.data.msg
        ? err.response.data.msg
        : 'Login failed. Please check your network and credentials.';
      alert(msg);
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4">Login</Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="Email" name="email" fullWidth margin="normal" onChange={handleChange} required />
        <TextField label="Password" name="password" type="password" fullWidth margin="normal" onChange={handleChange} required />
        <Button type="submit" variant="contained" color="primary">Login</Button>
      </form>
    </Container>
  );
}

export default Login;
