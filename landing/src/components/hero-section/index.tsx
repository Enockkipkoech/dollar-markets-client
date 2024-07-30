/* eslint-disable @next/next/no-img-element */
import React from "react";
import {
  CardGrid,
  CWrapper,
  HeroSectionComponent,
  IBox,
  ICover,
  LoginButton,
  NewImage,
  SignUpButton,
} from "./styles";
import { Box } from "@mui/material";
import { useRouter } from "next/router";
import Image from "next/image";

const icons = [
  { src: "/master.svg", alt: "icon1", text: "Masterclasses & Guides" },
  { src: "/daily.svg", alt: "icon2", text: "Daily Blogs & Stories" },
  { src: "/comm.svg", alt: "icon3", text: "Communities" },
];

const HeroSection = () => {
  const router = useRouter();
  return (
    <HeroSectionComponent>
      <Box className="hero_content">
        <Box className="hero_text">
          <h1>Learn & Earn Dollars Online</h1>
          <span>
            Africa&apos;s first Mega App
            <br />
          </span>
          <CardGrid>
            <CWrapper>
              {icons.map((icon, index) => (
                <ICover key={index}>
                  <IBox>
                    <NewImage>
                      <Image
                        src={icon.src}
                        alt={icon.alt}
                        width={24}
                        height={24}
                      />
                    </NewImage>
                  </IBox>
                  <h2>{icon.text}</h2>
                </ICover>
              ))}
            </CWrapper>
          </CardGrid>
        </Box>
        <Box className="hero_image">
          <img src="/hero-coin.svg" alt="hero-section-image" />
        </Box>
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
            Earn, Save and Copy Trade with &nbsp;
            <span>Dollars App</span>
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