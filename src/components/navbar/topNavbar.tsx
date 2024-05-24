import { NavContainer, NavWrapper } from "@/styles/navbar-styles/topbar-styles";
import { Box } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import React from "react";

const TopNavbar = () => {
  const router = useRouter();
  return (
    <NavContainer>
      <NavWrapper>
        <img
          src="/Logo.svg"
          alt="logo"
          className="logo"
          onClick={() => router.push("/")}
        />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <Image
            src="/nav/arrow.svg"
            alt="menu icon"
            width={20}
            height={20}
            style={{ cursor: "pointer" }}
            onClick={() => router.push("/instant-pay")}
          />

          <Image
            src="/nav/wallet.svg"
            alt="menu icon"
            width={20}
            height={20}
            onClick={() => router.push("/instant-pay/wallet")}
          />

          <Image
            src="/nav/menu.svg"
            alt="menu icon"
            width={20}
            height={20}
            onClick={() => router.push("/instant-pay")}
          />
        </Box>
      </NavWrapper>
    </NavContainer>
  );
};

export default TopNavbar;
