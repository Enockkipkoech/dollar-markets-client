/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { NavbarLogo, OpenButton, SharedNavWrapper } from "./styles";
import { Box, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const LaunchComponent = () => {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <SharedNavWrapper
      sx={{
        paddingBottom: "1px",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* <IconButton
        onClick={handleClose}
        sx={{
          color: "#D6FC3E",
          marginLeft: "-10px",
        }}
      >
        <CloseIcon />
      </IconButton> */}
      <NavbarLogo>
        <img src="/logo.svg" alt="logo" />
        <Box className="text-box">
          <h1>DollarsApp</h1>
          <span>.me</span>
        </Box>
      </NavbarLogo>
      <OpenButton href="https://app.dollarapp.me/?action=login">
        Open
      </OpenButton>
    </SharedNavWrapper>
  );
};

export default LaunchComponent;
