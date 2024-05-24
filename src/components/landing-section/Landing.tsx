import React, { useState } from "react";
import DefaultLayout from "../layouts";
import { Box } from "@mui/material";
import {
  FooterFlexColumn,
  FooterFlexRow,
  FooterText,
  ImageContainer,
  LandingButton,
  LandingButton2,
  LandingCardContainer,
  LandingFooter,
  LandingWrapper,
  LandingWrapper2,
} from "@/styles/landing-styles";
import { LandingNav } from "../navbar";
import { useRouter } from "next/router";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Link from "next/link";
import HeadMetaData from "../headMetadata";
import OtpModal from "../modals/otpModal";
import { BlueButton } from "@/styles/Buttons";

const Landing = () => {
  const router = useRouter();
  const data = [
    {
      image: "/landing/earn.svg",
      title: "Earning",
      text: "Turn your skills into cash. Find work or get paid instantly with P2P.",
    },
    {
      image: "/landing/growing.svg",
      title: "Growing Money",
      text: "Grow your wealth with ease. Copy successful traders, invest in stocks & crypto.",
    },
    {
      image: "/landing/learning.svg",
      title: "Learning",
      text: "Curated Content, Boost your skills to stay ahead of the curve.",
    },
    {
      image: "/landing/copy.svg",
      title: "Copy Trading",
      text: "Effortless investing. Copy the pros, diversify your portfolio and watch it grow.",
    },
  ];

  const carddata = [
    {
      icon: "/landing/grow.svg",
      title: "Make Money",
      text: "Level Up Your Skills, Find Work & Get Paid!",
      text1:
        "Fast and Easy Ways to Monetize your Skills. Personalized expert guides for high-paying gigs.",
      link: "/mmc",
    },
    {
      icon: "/landing/make.svg",
      title: "Grow Your Money",
      text: "Simple & Verified strategies to Earn Passive Income",
      text1:
        "Copy Trading and Trusted Analysis Trade, Save & Invest in Crypto, FX, Stocks and more!",
      link: "/gmc",
    },
  ];

  const [open, setOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [OtpValue, setOtpValue] = useState("");

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <>
      <HeadMetaData pageTitle="Dollar App" />
      <LandingWrapper>
        <LandingWrapper2>
          <LandingNav />
          <h1>
            Earn & Grow your money, <br />{" "}
            <span style={{ color: "#B8F5F8" }}>Learn to make even more</span>{" "}
            <br /> on Africa&apos;s first super App.
          </h1>
          <br />
          <ImageContainer src="/landing/new.svg" alt="profile" />
          <Box className="landing-header-text">
            Your Personal Guide on Trading, <br />
            Investing and Learning!
          </Box>
          <OtpModal
            isOtpModalOpen={open}
            onClose={toggleDrawer(false)}
            onOpen={toggleDrawer(true)}
            phoneNumber={phoneNumber}
            setPhoneNumber={setPhoneNumber}
            OtpValue={OtpValue}
            setOtpValue={setOtpValue}
            ButtonTitle="Continue"
          />
          <LandingButton onClick={toggleDrawer(true)}>
            Get the Experience now!
          </LandingButton>
        </LandingWrapper2>
        {carddata.map((item, index) => (
          <Box
            sx={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "5px",
              marginTop: "40px",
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
                fontFamily: "Inter",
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
                width: "274px",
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
                marginTop: "20px",
              }}
            >
              {item.text1}
            </span>
            <Box
              sx={{
                position: "absolute",
                top: "4px",
                right: "4px",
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
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            width: "80%",
            justifyItems: "center",
            alignItems: "center",
            paddingY: "1rem"
          }}
        >
          {data.map((item: any, index: any) => (
            <LandingCardContainer key={index} style={{ width: "100%" }}>
              <img src={item.image} alt="profile" />
              <Box
                style={{
                  display: "flex",
                  flexDirection: "column",
                  width: "236px",
                  gap: "5px",
                  justifyContent: "start",
                  alignItems: "start",
                  height: "100%",
                }}
              >
                <span className="title">{item.title}</span>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "400",
                    color: "#6C6C6C",
                    textAlign: "start",
                    fontFamily: "Inter",
                  }}
                >
                  {item.text}
                </span>
              </Box>
            </LandingCardContainer>
          ))}
        </Box>

        <Box
          style={{
            marginTop: "30px",
            display: "flex",
            alignItems: "center",
            color: "#0063F5",
            fontSize: "16px",
            fontWeight: "600",
            textAlign: "center",
          }}
        >
          Discover the Ultimate toolkit
        </Box>
        <br />
        <span className="discover-text">
          Earn, Save,Trade, Invest & Learn <br /> Learn in One Place.
        </span>
        <LandingButton2>Make Money Now</LandingButton2>
        <br />
      </LandingWrapper>
      <LandingFooter>
        <FooterFlexRow>
          <img src="/Logo.svg" alt="logo" />
          <FooterFlexColumn>
            <FooterFlexRow
              style={{ cursor: "pointer" }}
              onClick={() => router.push("/about-us")}
            >
              <FooterText style={{ textAlign: "start", padding: "0 4px" }}>
                About Us
              </FooterText>
              <ChevronRightIcon sx={{ width: "30px", color: "#393939" }} />
            </FooterFlexRow>
            <FooterFlexRow
              style={{ cursor: "pointer" }}
              onClick={() => router.push("/policy")}
            >
              <FooterText style={{ textAlign: "start", padding: "0 4px" }}>
                Cookie Policy
              </FooterText>
              <ChevronRightIcon sx={{ width: "30px", color: "#393939" }} />
            </FooterFlexRow>
            <FooterFlexRow
              style={{ cursor: "pointer" }}
              onClick={() => router.push("/privacy")}
            >
              <FooterText style={{ textAlign: "start", padding: "0 4px" }}>
                Privacy Policy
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
          © {new Date().getFullYear()} Dollar App. All rights reserved
        </FooterText>
      </LandingFooter>
    </>
  );
};

export default Landing;
