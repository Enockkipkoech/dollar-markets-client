/* eslint-disable @next/next/no-img-element */
import React from "react";
import { SharedNavWrapper, NavbarComponent, NavbarLogo } from "./styles";
import { Box, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import LaunchComponent from "./launch";

const Navbar = () => {
  return (
    <NavbarComponent>
      <LaunchComponent />
      <SharedNavWrapper>
        <NavbarLogo>
          <img src="/logo1.svg" alt="logo" />
        </NavbarLogo>
        <Box sx={{ display: "flex", flexDirection: "row" }}>
          <IconButton>
            <SearchOutlinedIcon sx={{ color: "#fff", fontSize: "24px" }} />
          </IconButton>
          <IconButton>
            <MenuIcon sx={{ color: "#fff", fontSize: "24px" }} />
          </IconButton>
        </Box>
      </SharedNavWrapper>
    </NavbarComponent>
  );
};

export default Navbar;
