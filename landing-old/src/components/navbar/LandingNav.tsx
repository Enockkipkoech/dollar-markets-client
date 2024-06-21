import {
    LandingNavWrapper,
    NavContainer,
  } from "@/styles/navbar-styles/topbarstyle";
  import { Box } from "@mui/material";
  import Image from "next/image";
  import { useRouter } from "next/router";
  import React from "react";
  
  const LandingNav = () => {
    const router = useRouter();
    return (
      <NavContainer
        sx={{
          position: "absolute",
          top: "0",
          left: "0",
          background: "transparent",
        }}
      >
        <LandingNavWrapper>
          <Image
            src="/logo2.svg"
            alt="logo"
            width={115}
            height={37}
            className="logo"
            onClick={() => router.push("/")}
          />
        </LandingNavWrapper>
      </NavContainer>
    );
  };
  export default LandingNav;
  