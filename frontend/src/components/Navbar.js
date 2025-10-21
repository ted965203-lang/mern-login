import React from 'react';
import { AppBar, Toolbar, Button, Typography, Box } from '@material-ui/core';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { setAuthToken } from '../api';

function Navbar() {
  const history = useHistory();
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar>
        <Box flexGrow={1} />
        {!isAuthenticated && (
          <>
            <Button color="primary" onClick={() => history.push('/register')}>Register</Button>
            <Button color="secondary" onClick={() => history.push('/login')}>Login</Button>
          </>
        )}
        {isAuthenticated && (
          <>
            <Typography variant="body1" style={{ marginRight: 16 }}>
              {user && user.name ? `Welcome, ${user.name}` : 'Welcome'}
            </Typography>
            <Button
              color="default"
              onClick={() => {
                setAuthToken(null);
                logout();
                alert('Logout successful');
                history.push('/login');
              }}
            >
              Logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
