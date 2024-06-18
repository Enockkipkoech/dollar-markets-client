/* eslint-disable @next/next/no-img-element */
import React from "react";
import { FooterContainer } from "./styles";
import { Box, IconButton } from "@mui/material";

const Footer = () => {
  return (
    <FooterContainer>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <img src="/logo1.svg" alt="logo" />
        <h1>Products</h1>
      </Box>
      <Box className="socials">
        <IconButton>
          <Box className="socials__icons">
            <img src="/twitter.svg" alt="twitter" />
          </Box>
        </IconButton>
        <IconButton>
          <Box className="socials__icons">
            <img src="/telegram.svg" alt="twitter" />
          </Box>
        </IconButton>
        <IconButton>
          <Box className="socials__icons">
            <img src="/whatsapp.svg" alt="twitter" />
          </Box>
        </IconButton>
      </Box>
    </FooterContainer>
  );
};

export default Footer;
