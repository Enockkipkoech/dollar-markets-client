import React from "react";
import DefaultLayout from "../layouts";
import { Box, Button } from "@mui/material";
import {
  ImageContainer,
  LandingButton,
  LandingCardContainer,
  LandingFooter,
  LandingWrapper
} from "@/styles/landing-styles";
import { BlueButton } from "@/styles/Buttons";

const Landing = () => {
  return (
    <DefaultLayout pageTitle="Landing Page">
      <LandingWrapper>
        <ImageContainer src="/landing/landing.svg" alt="profi<le" />
        <h1>
          Africa&#x27;s 1st Exchange Aggregator. Earn, Spend, Grow Money in
          Dollar Markets.
        </h1>
        <Box className="landing-header-text">
          Unlock Africa's top app for earning,
          <br />
          spending, and growing money. Trade skills,
          <br />
          and local currency seamlessly.
        </Box>
        <LandingButton>Experience it now</LandingButton>
        <Box className="sub-header" style={{ marginTop: "50px" }}>
          Testimonials
        </Box>
        <Box className="landing-text">done</Box>
        <Box className="sub-header" style={{ marginTop: "30px" }}>
          Dollar Markets Product
        </Box>
        <LandingCardContainer>
          <img src="/landing/image.png" alt="profile" />
          <Box
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              justifyContent: "start",
              alignItems: "start",
              height: "100%"
            }}
          >
            <span className="sub-header">Copy trading</span>
            <span className="landing-text">
              Mimic our pro expert traders, earn with dollar markets... Easy
              follow, smart trades.
            </span>

            <Button
              sx={{
                padding: "5px 10px",
                fontSize: "12px",
                fontWeight: "400",
                background: "#0063F5",
                color: "#fff",
                textTransform: "none",

                ":hover": { background: "#0063F5" }
              }}
            >
              View More
            </Button>
          </Box>
        </LandingCardContainer>

        <LandingFooter>Hello</LandingFooter>
      </LandingWrapper>
    </DefaultLayout>
  );
};

export default Landing;
