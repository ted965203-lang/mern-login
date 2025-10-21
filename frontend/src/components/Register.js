import React, { useState } from 'react';
import { Container, TextField, Button, Typography } from '@material-ui/core';
import api, { setAuthToken } from '../api';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../AuthContext';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const history = useHistory();
  const { login } = useAuth();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/api/auth/register', form);
      const { token, user } = res.data;
      if (token) {
        setAuthToken(token);
        login(token, user);
      }
      alert('Registered successfully');
      history.push('/');
    } catch (err) {
      const msg = err && err.response && err.response.data && err.response.data.msg
        ? err.response.data.msg
        : 'Registration failed. Please try again.';
      alert(msg);
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h4">Register</Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="Name" name="name" fullWidth margin="normal" onChange={handleChange} required />
        <TextField label="Email" name="email" fullWidth margin="normal" onChange={handleChange} required />
        <TextField label="Password" name="password" type="password" fullWidth margin="normal" onChange={handleChange} required />
        <Button type="submit" variant="contained" color="primary">Register</Button>
      </form>
    </Container>
  );
}

export default Register;
