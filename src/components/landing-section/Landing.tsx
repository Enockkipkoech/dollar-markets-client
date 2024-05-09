import React from "react";
import DefaultLayout from "../layouts";
import { Box } from "@mui/material";
import {
  FooterFlexColumn,
  FooterFlexRow,
  FooterText,
  ImageContainer,
  LandingButton,
  LandingCardContainer,
  LandingFooter,
  LandingWrapper
} from "@/styles/landing-styles";
import { useRouter } from "next/router";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Link from "next/link";
import { text } from "stream/consumers";
const Landing = () => {
  const router = useRouter();
  const data = [
    {
      image: "/landing/dollar.svg",
      title: "Earning",
      text: "Turn your skills into cash. Find work or get paid instantly with P2P."
    },
    {
      image: "/landing/dollar.svg",
      title: "Growing Money",
      text: "Grow your wealth with ease. Copy successful traders, invest in stocks & crypto"
    },
    {
      image: "/landing/dollar.svg",
      title: "Learning",
      text: "Knowledge is power. Equip yourself with skills and stay informed."
    },
    {
      image: "/landing/dollar.svg",
      title: "Copy Trading",
      text: "Effortless investing. Copy the pros, diversify your portfolio and watch it grow"
    }
  ];

  const carddata = [
    {
      icon: "/landing/make.svg",
      title: "make Money",
      text: "Empower Your Hustle. Learn, Earn, Repeat.",
      text1:
        "Level Up to Earn BigTurn your Skills to Money: Explore masterclasses and expert guides for high-paying gigs.",
        link:"/mmc"
    },
    {
      icon: "/landing/grow.svg",
      title: "Grow Money",
      text: "Save Money Smarter, Grow Money Faster",
      text1: "Copy trades, Trade with crypto and save money to earn interest",
      link:"/gmc"
    }
  ];

  return (
    <DefaultLayout pageTitle="Landing Page">
      <LandingWrapper>
        <h1>
          Africa&apos;s First Super app, <br /> you go-to stop for <br /> making
          money
        </h1>
        <br />
        <ImageContainer src="/landing/landing.svg" alt="profi<le" />

        <Box className="landing-header-text">
          Simplify, Trade, Learn, Earn, Repeat! <br /> The ultimate toolkit to
          make money in one place.
        </Box>
        <LandingButton onClick={() => router.push("/landing/query")}>
          Get the Experience now!
        </LandingButton>
        {carddata.map((item, index) => (
          <Box
            sx={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "5px",
              marginTop: "40px"
            }}
            key={index}
            onClick={() => {
              router.push(item.link);
            }}
          >
            <img src={item.icon} alt="icon" />
            <span
              style={{
                color: "#0063F5",
                fontSize: "16px",
                fontWeight: "600",
                textAlign: "center",
                fontFamily: "Inter"
              }}
            >
              {item.title}
            </span>
            <span
              style={{
                fontSize: "12px",
                fontWeight: "400",
                color: "#6C6C6C",
                textAlign: "center",
                fontFamily: "Inter",
                width: "274px"
                // lineHeight: "14.52px"
              }}
            >
              {item.text}
            </span>
            <span
              style={{
                fontSize: "12px",
                fontWeight: "400",
                color: "#6C6C6C",
                textAlign: "center",
                fontFamily: "Inter",
                width: "274px",
                marginTop: "20px"
                // lineHeight: "14.52px"
              }}
            >
              {item.text1}
            </span>
            <Box
              sx={{
                position: "absolute",
                top: "4px",
                right: "4px"
              }}
            >
              <img src="/landing/arrow.svg" alt="arrow" />
            </Box>
          </Box>
        ))}

        <br />
        <br />

        <Box>
          <img src="/landing/lpic.png" alt="picture" />
        </Box>
        <br />
        {data.map((item, index) => (
          <LandingCardContainer key={index}>
            <img src={item.image} alt="profile" />
            <Box
              style={{
                display: "flex",
                flexDirection: "column",
                width: "236px",
                gap: "5px",
                justifyContent: "start",
                alignItems: "start",
                height: "100%"
              }}
            >
              <span className="title">{item.title}</span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: "400",
                  color: "#6C6C6C",
                  textAlign: "start",
                  fontFamily: "Inter"
                }}
              >
                {item.text}
              </span>
            </Box>
          </LandingCardContainer>
        ))}

        <Box
          style={{
            marginTop: "30px",
            display: "flex",
            alignItems: "center",
            color: "#0063F5",
            fontSize: "16px",
            fontWeight: "500",
            textAlign: "center"
          }}
        >
          Discover the Ultimate toolkit
        </Box>
        <br />
        <span className="discover-text">
          Make money all in one place. Make <br /> and Grow Money.
        </span>
        <LandingButton>Make Money Now</LandingButton>
        <br />
      </LandingWrapper>
      <LandingFooter>
        <FooterFlexRow>
          <img src="/Logo.svg" alt="logo" />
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
        <FooterFlexRow style={{ justifyContent: "center", gap: "20px" }}>
          {/* links */}
          <Link href="https://facebook.com" target="_blank">
            <img src="/socio-icons/facebook.svg" alt="logo" />
          </Link>
          <img src="/socio-icons/insta.svg" alt="logo" />
          <img src="/socio-icons/x.svg" alt="logo" />
          <img src="/socio-icons/youtube.svg" alt="logo" />
        </FooterFlexRow>
        <Box sx={{ width: "100%", border: "0.5px solid #DCD9CE" }}></Box>
        <FooterText>
          © {new Date().getFullYear()} Dollar Markets. All rights reserved
        </FooterText>
      </LandingFooter>
    </DefaultLayout>
  );
};

export default Landing;
