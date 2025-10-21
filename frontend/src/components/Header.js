import React from 'react';
import { AppBar, Toolbar, Typography } from '@material-ui/core';

function Header() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6">Welcome to MERN Auth App</Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
