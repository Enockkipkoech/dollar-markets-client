/* eslint-disable @next/next/no-img-element */
import React from "react";
import { NavbarLogo, OpenButton, SharedNavWrapper } from "./styles";
import { Box } from "@mui/material";

const LaunchComponent = () => {
  return (
    <SharedNavWrapper sx={{ paddingBottom: "10px" }}>
      <NavbarLogo>
        <img src="/logo.svg" alt="logo" />
        <Box className="text-box">
          <h1>Dollars App</h1>
          <span>Earn & Grow Money</span>
        </Box>
      </NavbarLogo>
      <OpenButton href="https://app.dollarapp.me/?action=login">Open</OpenButton>
    </SharedNavWrapper>
  );
};

export default LaunchComponent;
