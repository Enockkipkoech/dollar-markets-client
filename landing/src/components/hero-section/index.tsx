/* eslint-disable @next/next/no-img-element */
import React from "react";
import { HeroSectionComponent, LoginButton, SignUpButton } from "./styles";
import { Box } from "@mui/material";
import { useRouter } from "next/router";


const HeroSection = () => {
  const router = useRouter();
  return (
    <HeroSectionComponent>
      <Box className="hero_section__title_box">
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <h1>Earn & Grow your Money. Tried, Tested </h1>
          <span>
            Join others in Making and Growing Wealth on Africa’s first Super App
          </span>
        </Box>
        <img src="/hero-coin.svg" alt="hero-section-image" />
      </Box>
      <Box className="join_to_earn__box">
        <Box
          className="header"
          sx={{
            ".gif": {
              display: "flex",
              marginLeft: "-10px",
              marginTop: "-5px",
              width: "40px",
              height: "40px",
              img: {
                width: "100%",
                height: "100%",
              },
            },
          }}
        >
          <Box className="gif">
            <img src="/coin-gif.gif" alt="$" />
          </Box>
          <h1>
            Join To Earn, Save and Copy Trade with&nbsp;
            <span>Dollar App</span>
          </h1>
        </Box>
        {/* <Box className="buttons_box">
          <SignUpButton onClick={() => router.push("https://app.dollarapp.me/?action=login")}>Sign Up</SignUpButton>
          <LoginButton onClick={() => router.push("https://app.dollarapp.me/?action=login")}>Login</LoginButton>
        </Box> */}
      </Box>
    </HeroSectionComponent>
  );
};

export default HeroSection;
