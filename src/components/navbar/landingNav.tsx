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
      </LandingNavWrapper>
    </NavContainer>
  );
};
export default LandingNav;
