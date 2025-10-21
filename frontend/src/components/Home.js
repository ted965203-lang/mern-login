import React from 'react';
import { Container, Typography, Box } from '@material-ui/core';

function Home() {
  return (
    <Container maxWidth="md" style={{ textAlign: 'center', marginTop: '60px' }}>
      <Box mt={4}>
        <Typography variant="h5">This is the home page. Use the navbar to register, login or logout.</Typography>
      </Box>
    </Container>
  );
}

export default Home;
