import React from 'react';
import { Container, Button, Typography, Box } from '@material-ui/core';
import { useHistory } from 'react-router-dom';

function Home() {
  const history = useHistory();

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
        <Button
          variant="contained"
          color="secondary"
          onClick={() => history.push('/login')}
        >
          Login
        </Button>
      </Box>
    </Container>
  );
}

export default Home;
