import React, { useState } from "react";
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
  LandingWrapper3,
  LandingWrapper4,
  LandingButton3,
  Wrapper2,
  Wrapper3,
  Wrapper4,
  IconWrapper,
  LandingCard,
  FooterFlexRow2,
  FooterText2,
  FooterFlexRow3,
  ResponsiveImage,
  ResponsiveImage2,
  ResponsiveImage3,
} from "@/styles/landing-styles";
import { LandingNav } from "../navbar";
import { useRouter } from "next/router";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Link from "next/link";
import HeadMetaData from "../headMetadata";
import { useMediaQuery } from "@mui/material";
import Image from "next/image";

const Landing = () => {
  const router = useRouter();
  const isSmallScreen = useMediaQuery("(max-width: 768px)");

  const carddata = [
    {
      icon: "/landing/grow.svg",
      title: "Earn Online",
      text: "Level Up Your Skills, Find Work & Get Paid!",
      text1:
        "Fast and Easy Ways to Monetize your Skills. Personalized expert guides for high-paying gigs.",
      link: "https://app.dollarapp.me/mmc",
    },
    {
      icon: "/landing/make.svg",
      title: "Grow Your Money",
      text: "Simple & Verified strategies to Earn Passive Income",
      text1:
        "Copy Trading and Trusted Analysis Trade, Save & Invest in Crypto, FX, Stocks and more!",
      link: "https://app.dollarapp.me/gmc/select",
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
          <LandingWrapper4>
            <LandingWrapper3>
              <LandingNav />

              <LandingButton3
                onClick={() => {
                  router.push("https://app.dollarapp.me/");
                }}
              >
                Launch App
              </LandingButton3>
            </LandingWrapper3>
            <br />
            <Wrapper2>
              <Wrapper3>
                <h1>
                  EARN & GROW
                  <br /> YOUR MONEY
                  <br /> TRIED, TESTED
                </h1>
                <br />
                <Box className="landing-header-text">
                  Join others in making and growing wealth on Africa&apos;s{" "}
                  <br />
                  first SuperApp
                </Box>
              </Wrapper3>

              <br />
              <Wrapper4>
                <ImageContainer src="/landing/new.svg" alt="picture" />
                {isSmallScreen && (
                  <LandingButton
                    onClick={() => {
                      router.push("https://app.dollarapp.me/");
                    }}
                  >
                    MAKE MONEY NOW
                  </LandingButton>
                )}
              </Wrapper4>
            </Wrapper2>
          </LandingWrapper4>
        </LandingWrapper2>
        <IconWrapper>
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
              <ResponsiveImage3 src={item.icon} alt="icon" />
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
                <Image
                  src="/landing/arrow.svg"
                  alt="arrow"
                  width={24}
                  height={24}
                />
              </Box>
            </Box>
          ))}
        </IconWrapper>
        <br />
        <br />

        <br />
        <Box className="landing-header-text">
          <h3>SKILL UP, GET PAID</h3>
        </Box>
        <Box
          style={{
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
            width: "100%",
            height: "auto",
          }}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            width: "60%",
            justifyItems: "center",
            alignItems: "center",
            paddingY: "1rem",
          }}
        >
          <LandingCardContainer>
            <LandingCard>
              <ResponsiveImage2
                src="/landing/earn.svg"
                alt="Earning Icon"
                width={106}
                height={107}
              />
              <h6>Earning</h6>
              <p>
                Turn your skills into cash. Find work or get paid instantly with
                P2P.
              </p>
            </LandingCard>
            <LandingCard>
              <ResponsiveImage2
                src="/landing/growing.svg"
                alt="Growing Money Icon"
                width={106}
                height={107}
              />
              <h6>Growing Money</h6>
              <p>
                Grow your wealth with ease. Copy successful traders, invest in
                stocks & crypto.
              </p>
            </LandingCard>
            <LandingCard>
              <ResponsiveImage2
                src="/landing/learning.svg"
                alt="Learning Icon"
                width={106}
                height={107}
              />
              <h6>Learning</h6>
              <p>
                Curated Content. Boost your skills to stay ahead of the curve.
              </p>
            </LandingCard>
            <LandingCard>
              <ResponsiveImage2
                src="/landing/copy.svg"
                alt="Copy Trading Icon"
                width={106}
                height={107}
              />
              <h6>Copy Trading</h6>
              <p>
                Effortless investing. Copy the pros, diversify your portfolio
                and watch it grow.
              </p>
            </LandingCard>
          </LandingCardContainer>
        </Box>
        <LandingButton2
          onClick={() => {
            router.push("https://app.dollarapp.me/mmc");
          }}
        >
          MAKE MONEY NOW
        </LandingButton2>
        <br />
      </LandingWrapper>
      <LandingFooter>
        <FooterFlexRow>
          <FooterFlexRow3>
            <ResponsiveImage
              src="/Logo.svg"
              alt="logo"
              width={133}
              height={42}
            />{" "}
          </FooterFlexRow3>
          <FooterFlexColumn>
            <FooterFlexRow
              style={{ cursor: "pointer" }}
              onClick={() => router.push("https://www.dollarapp.me/about-us")}
            >
              <FooterText style={{ padding: "0 4px" }}>About Us</FooterText>
              {isSmallScreen && (
                <ChevronRightIcon sx={{ width: "30px", color: "#393939" }} />
              )}
            </FooterFlexRow>
            <FooterFlexRow
              style={{ cursor: "pointer" }}
              onClick={() => router.push("https://www.dollarapp.me/policy")}
            >
              <FooterText style={{ padding: "0 4px" }}>
                Cookie Policy
              </FooterText>
              {isSmallScreen && (
                <ChevronRightIcon sx={{ width: "30px", color: "#393939" }} />
              )}
            </FooterFlexRow>
            <FooterFlexRow
              style={{ cursor: "pointer" }}
              onClick={() => router.push("https://www.dollarapp.me/privacy")}
            >
              <FooterText style={{ padding: "0 4px" }}>
                Privacy Policy
              </FooterText>
              {isSmallScreen && (
                <ChevronRightIcon sx={{ width: "30px", color: "#393939" }} />
              )}
            </FooterFlexRow>
          </FooterFlexColumn>
        </FooterFlexRow>
        <FooterFlexRow2 style={{ justifyContent: "center", gap: "20px" }}>
          <Link
            href="https://chat.whatsapp.com/ErNgRq3TDDIAP1hu8g8ZLk"
            target="_blank"
          >
            <img src="/socio-icons/whatsapp.svg" alt="logo" />
          </Link>
          <Link href="https://t.me/+9cETVWMPMHc5OGI0" target="_blank">
            <img src="/socio-icons/telegram.svg" alt="logo" />
          </Link>
          <Link href="https://x.com/dollarapp260?s=21" target="_blank">
            <img src="/socio-icons/X.svg" alt="logo" />
          </Link>
        </FooterFlexRow2>
        {isSmallScreen && (
          <Box sx={{ width: "100%", border: "0.5px solid #DCD9CE" }}></Box>
        )}
        <FooterText2>
          © {new Date().getFullYear()} Dollar App. All rights reserved
        </FooterText2>
      </LandingFooter>
    </>
  );
};

export default Landing;
