import {
  LandingNavWrapper,
  NavContainer
} from "@/styles/navbar-styles/topbar-styles";
import { Box } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import React from "react";

const LandingNav = () => {
  const router = useRouter();
  return (
    <NavContainer>
      <LandingNavWrapper>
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
            gap: "20px"
          }}
        >
          <Image src="/menu.svg" alt="menu icon" width={25} height={25} />
        </Box>
      </LandingNavWrapper>
    </NavContainer>
  );
};
export default LandingNav;
