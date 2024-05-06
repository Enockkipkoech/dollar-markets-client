import { NavContainer, NavWrapper } from "@/styles/navbar-styles/topbar-styles";
import { Box } from "@mui/material";
import Image from "next/image";
import React from "react";

const TopNavbar = () => {
  return (
    <NavContainer>
      <NavWrapper>
        <img src="/Logo.svg" alt="logo" />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <Image src="/nav/arrow.svg" alt="menu icon" width={20} height={20} />

          <Image src="/nav/wallet.svg" alt="menu icon" width={20} height={20} />

          <Image src="/nav/menu.svg" alt="menu icon" width={20} height={20} />
        </Box>
      </NavWrapper>
    </NavContainer>
  );
};

export default TopNavbar;
