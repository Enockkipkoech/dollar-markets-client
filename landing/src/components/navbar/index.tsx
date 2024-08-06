/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { SharedNavWrapper, NavbarComponent, NavbarLogo } from "./styles";
import {
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import HomeIcon from "@mui/icons-material/Home";
import LaunchComponent from "./launch";
import CallIcon from "@mui/icons-material/Call";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import InfoIcon from "@mui/icons-material/Info";
import Link from "next/link";
import CloseIcon from "@mui/icons-material/Close";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <NavbarComponent
      sx={{
        background: "#131316",
      }}
    >
      <LaunchComponent />
      {/* <SharedNavWrapper>
        <NavbarLogo>
          <img src="/logo1.svg" alt="logo" />
        </NavbarLogo>
        <Box sx={{ display: "flex", flexDirection: "row" }}>
          <IconButton>
            <SearchOutlinedIcon sx={{ color: "#fff", fontSize: "24px" }} />
          </IconButton>
          <IconButton onClick={toggleDrawer}>
            <MenuIcon sx={{ color: "#fff", fontSize: "24px" }} />
          </IconButton>
        </Box>
      </SharedNavWrapper> */}

      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer}>
        <Toolbar
          sx={{ justifyContent: "flex-end", backgroundColor: "#212126" }}
        >
          <IconButton onClick={toggleDrawer}>
            <CloseIcon sx={{ color: "#D1D3D4" }} />
          </IconButton>
        </Toolbar>
        <Box
          sx={{ width: "360px", backgroundColor: "#212126", height: "100%" }}
        >
          <List>
            <Link href="https://app.dollarapp.me/">
              <ListItem button>
                <ListItemIcon>
                  <HomeIcon sx={{ color: "#FFFFFF" }} />
                </ListItemIcon>
                <ListItemText
                  primary="Home"
                  sx={{
                    color: "#FFFFFF",
                    fontSize: "15px",
                    fontFamily: "DM Sans",
                    fontWeight: "700",
                  }}
                />
              </ListItem>
            </Link>
            <Link href="https://app.dollarapp.me/wallet">
              <ListItem button>
                <ListItemIcon>
                  <AccountBalanceWalletIcon sx={{ color: "#FFFFFF" }} />
                </ListItemIcon>
                <ListItemText
                  primary="Payments"
                  sx={{
                    color: "#FFFFFF",
                    fontSize: "15px",
                    fontFamily: "DM Sans",
                    fontWeight: "700",
                  }}
                />
              </ListItem>
            </Link>
            <Link href="/about-us">
              <ListItem button>
                <ListItemIcon>
                  <InfoIcon sx={{ color: "#FFFFFF" }} />
                </ListItemIcon>
                <ListItemText
                  primary="About"
                  sx={{
                    color: "#FFFFFF",
                    fontSize: "15px",
                    fontFamily: "DM Sans",
                    fontWeight: "700",
                  }}
                />
              </ListItem>
            </Link>
            <Link href="https://api.whatsapp.com/send?phone=254103828407">
              <ListItem button>
                <ListItemIcon>
                  <CallIcon sx={{ color: "#FFFFFF" }} />
                </ListItemIcon>
                <ListItemText
                  primary="Support"
                  sx={{
                    color: "#FFFFFF",
                    fontSize: "15px",
                    fontFamily: "DM Sans",
                    fontWeight: "700",
                  }}
                />
              </ListItem>
            </Link>
          </List>
        </Box>
      </Drawer>
    </NavbarComponent>
  );
};

export default Navbar;
