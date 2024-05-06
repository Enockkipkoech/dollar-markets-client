import React from "react";
import DefaultLayout from "../layouts";
import { Box, Button } from "@mui/material";
import {
  FooterFlexColumn,
  FooterFlexRow,
  FooterText,
  ImageContainer,
  LandingButton,
  LandingCardContainer,
  LandingFooter,
  LandingWrapper,
  SliderContainer
} from "@/styles/landing-styles";
import { useRouter } from "next/router";
import { ProTraderCard } from "@/styles/traders-styles";
import { BlueButton } from "@/styles/Buttons";
import { FlexRowItems, FlexColumnItems } from "@/styles/account-styles";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { NavContainer, NavWrapper } from "@/styles/nav-styles";
import Image from "next/image";
const Landing = () => {
  const router = useRouter();
  const image = "https://source.unsplash.com/100x100";

  return (
    <DefaultLayout pageTitle="Landing Page">
      <NavContainer>
        <NavWrapper>
          <img src="/Logo.svg" alt="logo" />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "20px"
            }}
          >
            <Image
              src="/nav/arrow.svg"
              alt="menu icon"
              width={20}
              height={20}
            />

            <Image
              src="/nav/wallet.svg"
              alt="menu icon"
              width={20}
              height={20}
            />

            <Image src="/nav/menu.svg" alt="menu icon" width={20} height={20} />
          </Box>
        </NavWrapper>
      </NavContainer>
      <LandingWrapper>
        <ImageContainer src="/landing/landing.svg" alt="profi<le" />
        <h1>
          Africa&apos;s 1st Exchange Aggregator. Earn, Spend, Grow Money in
          Dollar Markets.
        </h1>
        <Box className="landing-header-text">
          Unlock Africa&apos;s top app for earning,
          <br />
          spending, and growing money. Trade skills,
          <br />
          and local currency seamlessly.
        </Box>
        <LandingButton>Experience it now</LandingButton>
        <Box className="sub-header" style={{ marginTop: "50px" }}>
          Testimonials
        </Box>

        <SliderContainer>
          <ProTraderCard style={{ width: "300px" }}>
            <Box className="trader" sx={{ minHeight: "32px" }}>
              <FlexRowItems>
                <img src={image} alt="profile" />
                <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                  <Box className="name">Smith Doe</Box>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <Box className="followers">10 followers</Box>
                    <div className="gray-tag-box">
                      <span className="green_text">10%</span>
                    </div>
                  </FlexRowItems>
                </FlexColumnItems>
              </FlexRowItems>
              <BlueButton
                sx={{
                  width: "52px",
                  m: 0,
                  height: "100%",
                  ":hover": { background: "#0063F5" }
                }}
                onClick={() => router.push("/traders/query")}
              >
                View
              </BlueButton>
            </Box>

            <FlexRowItems
              sx={{
                height: "50px",
                alignItems: "center",
                padding: "0 10px",
                justifyContent: "space-between"
              }}
            >
              <FlexColumnItems sx={{ gap: "5px" }}>
                <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "9px" }}>ROI</span>
                  <span className="gray-tag-box" style={{ fontSize: "9px" }}>
                    24hrs
                  </span>
                </FlexRowItems>
                <span className="green_text">+75.5%</span>
              </FlexColumnItems>

              {/*TODO: implement a line & area chart*/}
              <Box sx={{ width: "152px", height: "40px" }}>
                <img src="/traders/graphs.svg" alt="" />
              </Box>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                padding: "0 10px",
                justifyContent: "space-between",
                mt: "15px"
              }}
            >
              <FlexColumnItems sx={{ gap: "5px" }}>
                <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "9px" }}>ROI</span>
                  <span className="gray-tag-box" style={{ fontSize: "9px" }}>
                    24hrs
                  </span>
                </FlexRowItems>
                <span className="green_text">+75.5%</span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px" }}>
                <span style={{ fontSize: "9px" }}>Drawdown</span>
                <span className="green_text">+75.5%</span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px" }}>
                <span style={{ fontSize: "9px" }}>AUM</span>
                <span className="green_text">KES 6,500.00</span>
              </FlexColumnItems>
            </FlexRowItems>
          </ProTraderCard>
          <ProTraderCard style={{ width: "100%" }}>
            <Box className="trader" sx={{ minHeight: "32px" }}>
              <FlexRowItems>
                <img src={image} alt="profile" />
                <FlexColumnItems sx={{ gap: "5px", ml: "10px" }}>
                  <Box className="name">Smith Doe</Box>
                  <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                    <Box className="followers">10 followers</Box>
                    <div className="gray-tag-box">
                      <span className="green_text" style={{ color: "#0063F5" }}>
                        10%
                      </span>
                    </div>
                  </FlexRowItems>
                </FlexColumnItems>
              </FlexRowItems>
              <BlueButton
                sx={{
                  width: "52px",
                  m: 0,
                  height: "100%",
                  ":hover": { background: "#0063F5" }
                }}
                onClick={() => router.push("/traders/query")}
              >
                View
              </BlueButton>
            </Box>

            <FlexRowItems
              sx={{
                height: "50px",
                alignItems: "center",
                padding: "0 10px",
                justifyContent: "space-between"
              }}
            >
              <FlexColumnItems sx={{ gap: "5px" }}>
                <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "9px" }}>ROI</span>
                  <span className="gray-tag-box" style={{ fontSize: "9px" }}>
                    24hrs
                  </span>
                </FlexRowItems>
                <span className="green_text">+75.5%</span>
              </FlexColumnItems>

              {/*TODO: implement a line & area chart*/}
              <Box sx={{ width: "152px", height: "40px" }}>
                <img src="/traders/graphs.svg" alt="" />
              </Box>
            </FlexRowItems>

            <FlexRowItems
              sx={{
                padding: "0 10px",
                justifyContent: "space-between",
                mt: "15px"
              }}
            >
              <FlexColumnItems sx={{ gap: "5px" }}>
                <FlexRowItems sx={{ alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "9px" }}>ROI</span>
                  <span className="gray-tag-box" style={{ fontSize: "9px" }}>
                    24hrs
                  </span>
                </FlexRowItems>
                <span className="green_text">+75.5%</span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px" }}>
                <span style={{ fontSize: "9px" }}>Drawdown</span>
                <span className="green_text">+75.5%</span>
              </FlexColumnItems>

              <FlexColumnItems sx={{ gap: "5px" }}>
                <span style={{ fontSize: "9px" }}>AUM</span>
                <span className="green_text">KES 6,500.00</span>
              </FlexColumnItems>
            </FlexRowItems>
          </ProTraderCard>
        </SliderContainer>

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
              onClick={() => router.push("/landing/query")}
            >
              View More
            </Button>
          </Box>
        </LandingCardContainer>
      </LandingWrapper>
      <LandingFooter>
        <FooterFlexRow>
          <img src="/Flogo.svg" alt="logo" />
          <FooterFlexColumn>
            <FooterFlexRow style={{ cursor: "pointer" }}>
              <FooterText style={{ textAlign: "start", padding: "0 4px" }}>
                Company
              </FooterText>
              <ChevronRightIcon sx={{ width: "30px", color: "#393939" }} />
            </FooterFlexRow>
            <FooterFlexRow style={{ cursor: "pointer" }}>
              <FooterText style={{ textAlign: "start", padding: "0 4px" }}>
                Legal
              </FooterText>
              <ChevronRightIcon sx={{ width: "30px", color: "#393939" }} />
            </FooterFlexRow>
            <FooterFlexRow style={{ cursor: "pointer" }}>
              <FooterText style={{ textAlign: "start", padding: "0 4px" }}>
                Community
              </FooterText>
              <ChevronRightIcon sx={{ width: "30px", color: "#393939" }} />
            </FooterFlexRow>
          </FooterFlexColumn>
        </FooterFlexRow>

        <FooterText>
          © {new Date().getFullYear()} Dollar Markets. All rights reserved
        </FooterText>
      </LandingFooter>
    </DefaultLayout>
  );
};

export default Landing;
