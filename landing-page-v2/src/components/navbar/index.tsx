/* eslint-disable @next/next/no-img-element */
import React from "react";
import {
  SharedNavWrapper,
  NavbarComponent,
  NavbarLogo,
  OpenButton,
} from "./styles";
import { Box } from "@mui/material";

const Navbar = () => {
  return (
    <NavbarComponent>
      <SharedNavWrapper sx={{ paddingBottom: "30px" }}>
        <NavbarLogo>
          <img src="/logo.svg" alt="logo" />
          <Box className="text-box">
            <h1>Dollars App</h1>
            <span>Earn & Grow Money</span>
          </Box>
        </NavbarLogo>
        <OpenButton>Open</OpenButton>
      </SharedNavWrapper>
      <SharedNavWrapper>
        <NavbarLogo>
          <img src="/logo1.svg" alt="logo" />
        </NavbarLogo>
      </SharedNavWrapper>
    </NavbarComponent>
  );
};

export default Navbar;
