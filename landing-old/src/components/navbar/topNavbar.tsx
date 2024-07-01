import React from "react";
import { NavContainer, NavWrapper } from "@/styles/navbar-styles/topbarstyle";
import { Box } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import ModalWithDropdown from "./MenuDropdown";

const TopNavbar = () => {
  const router = useRouter();
  return (
    <NavContainer>
      <NavWrapper>
        <Image
          src="/Logo.svg"
          alt="logo"
          width={110}
          height={90}
          className="logo"
          onClick={() => router.push("/")}
        />
        {/* <Box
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
            onClick={() => router.push("/instant-pay/ip2p")}
          />

          <Image
            src="/nav/wallet.svg"
            alt="menu icon"
            width={20}
            height={20}
            onClick={() => router.push("/wallet")}
          />

          <ModalWithDropdown />
        </Box> */}
      </NavWrapper>
    </NavContainer>
  );
};

export default TopNavbar;
