/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Box, Button, IconButton, styled } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const SharedNavWrapper = styled(Box)(() => ({
  position: "relative",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
  background: "#000",
  width: "100%",
  height: "100px",
  padding: "20px",
  "@media (min-width: 600px)": {
    width: "396px",
    left: "50%",
    transform: "translateX(-50%)",
  },
  "@media (max-width: 599px)": {
    width: "100vw",
    left: "0",
    transform: "none",
  },
}));

const NavbarLogo = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  color: "#fff",

  "& .text-box": {
    display: "flex",
    flexDirection: "column",
    fontFamily: "DM Sans",

    h1: {
      fontSize: "14px",
      fontWeight: "700",
    },
    span: {
      fontSize: "10px",
      fontWeight: "400",
    },
  },
}));

const OpenButton = styled(Button)(() => ({
  textTransform: "none",
  fontSize: "14px",
  fontWeight: "400",
  color: "#000",
  fontFamily: "DM Sans",
  borderRadius: "16px",
  width: "72px",
  background: "#D6FC3E",

  ":hover": {
    background: "#D6FC3E",
    color: "#000",
  },
}));

interface InstallModalProps {
  onInstallClick: () => void;
  onClose: () => void;
}

const LaunchComponent: React.FC<InstallModalProps> = ({
  onInstallClick,
  onClose,
}) => {
  return (
    <SharedNavWrapper
      sx={{ paddingBottom: "1px", display: "flex", alignItems: "center" }}
    >
      <IconButton
        onClick={onClose}
        sx={{
          color: "#D6FC3E",
          right: "20px",
          top: "2px",
          position: "absolute",
        }}
      >
        <CloseIcon />
      </IconButton>

      <NavbarLogo>
        <img src="/logo.svg" alt="logo" />
        <Box className="text-box">
          <h1>Dollars App</h1>
          <span>Earn & Grow Money</span>
        </Box>
      </NavbarLogo>
      <OpenButton onClick={onInstallClick}>Install</OpenButton>
    </SharedNavWrapper>
  );
};

export default LaunchComponent;
