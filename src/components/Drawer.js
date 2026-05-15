import React from "react";
import { useState } from "react";
import { Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Stack} from "@mui/material";
import {Tabs, Tab, } from "@mui/material";
import { NavLink } from "react-router-dom";


import MenuIcon from "@mui/icons-material/Menu"


export default function DrawerComp(){

    const[openDrawer, setOpenDrawer] = useState(false)

    return (<div>
        <Drawer open={openDrawer} onClose={() => setOpenDrawer(false)}>
            <List>
                <Stack>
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
                </Stack>
                <ListItemButton>
                    <ListItemIcon>
                        <ListItemText>
                            Log In
                        </ListItemText>
                    </ListItemIcon>
                </ListItemButton>
            </List>
            
        </Drawer>
        <IconButton sx={{color:"#fff",}}onClick={()=> setOpenDrawer(!openDrawer)}>
            <MenuIcon sx={{color:"#fff", transform: "scale(3)", width:"80px" }} />
        </IconButton>

    </div>)
};
