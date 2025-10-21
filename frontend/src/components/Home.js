import React from 'react';
import { Container, Button, Typography, Box } from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import { setAuthToken } from '../api';
import { useAuth } from '../AuthContext';

function Home() {
  const history = useHistory();
  const { isAuthenticated, logout } = useAuth();

  return (
    <Container maxWidth="sm" style={{ textAlign: 'center', marginTop: '100px' }}>
      <Typography variant="h4" gutterBottom>
        Welcome to MERN Auth App
      </Typography>
      <Box mt={4}>
        <Button
          variant="contained"
          color="primary"
          style={{ marginRight: '20px' }}
          onClick={() => history.push('/register')}
        >
          Register
        </Button>
        {!isAuthenticated && (
          <Button
            variant="contained"
            color="secondary"
            onClick={() => history.push('/login')}
          >
            Login
          </Button>
        )}
        {isAuthenticated && (
          <Button
            variant="outlined"
            color="default"
            style={{ marginLeft: '20px' }}
            onClick={() => {
              setAuthToken(null);
              logout();
              alert('Logout successful');
              history.push('/login');
            }}
          >
            Logout
          </Button>
        )}
      </Box>
    </Container>
  );
}

export default Home;
