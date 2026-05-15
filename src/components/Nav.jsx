import React from "react";
import { AppBar, Toolbar, Tabs, Tab, Button, useMediaQuery, useTheme } from "@mui/material";
import { NavLink } from "react-router-dom";
import DrawerComp from "./Drawer.js"
import logo from "./img/logo.png"

function Nav() {

  const theme=useTheme();
  const isMatch = useMediaQuery(theme.breakpoints.down('md'));


  return (
    <AppBar position="static">
      <Toolbar>
        <img src={logo} width="80px" alt="Edin-Tech Logo" />


        {isMatch ? (
          <DrawerComp/>
        ) : (
        <>
          <Tabs>
            <NavLink to="/">
              <Tab label="Home" textColor="primary"/>
            </NavLink>
            <NavLink to="/about">
              <Tab label="About" textColor="primary"/>
            </NavLink>
            <NavLink to="/contact">
              <Tab label="Contact" textColor="primary"/>
            </NavLink>
            <NavLink to="/products">
              <Tab label="Products" textColor="primary"/>
            </NavLink>            
          </Tabs>

          <Button sx={{marginLeft:"auto"}}  variant="contained">
            Log In
          </Button>
      </>
      )}
      </Toolbar>
    </AppBar>
  );
}

export default Nav;
