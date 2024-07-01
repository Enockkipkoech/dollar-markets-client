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
  GWrapper,
  Grid1,
  Grid2,
  Preview,
  GridCard,
  ResponsiveImage4,
  Grid4,
  Grid5,
  FooterFlexRow5,
  LandingCard2,
  LandingCardContainer2,
  LandingCardContainer3,
  TextContainer,
  LandingCardContainer5,
  ResponsiveImage5,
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
                  EARN & GROW <br />
                  YOUR MONEY
                  <br /> TRIED, TESTED
                </h1>
                <br />
                <Box className="landing-header-text">
                  Join others in making and growing wealth on <br />
                  Africa&apos;s first SuperApp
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
        <br />
        <Box className="landing-header-text">
          <h4>THE CORE</h4>
        </Box>
        <IconWrapper>
          <GWrapper>
            <Grid1>
              <Preview src="/pr1.svg" alt="Earning Icon" width={0} height={0} />
            </Grid1>
            <Grid2>
              <GridCard>
                {isSmallScreen && (
                  <ResponsiveImage5
                    onClick={() => {
                      router.push("https://app.dollarapp.me/");
                    }}
                    src="/UA.png"
                    alt="Right arrow"
                    width={13.1}
                    height={13.1}
                  />
                )}
                <Grid4>
                  <ResponsiveImage4
                    src="/CI.png"
                    alt="Earning Icon"
                    width={106}
                    height={107}
                  />
                  <Grid5>
                    <h6>Make Money</h6>
                    <Box className="h7">
                      Level Up Your Skills, Find Work & Get Paid!
                    </Box>
                    <p>
                      Fast and Easy Ways to Monetize your Skills. Explore
                      Masterclasses and Personalized expert guides for
                      high-paying gigs.
                    </p>
                  </Grid5>
                </Grid4>
              </GridCard>
              <GridCard>
                {isSmallScreen && (
                  <ResponsiveImage5
                    onClick={() => {
                      router.push("https://app.dollarapp.me/");
                    }}
                    src="/UA.png"
                    alt="Right arrow"
                    width={13.1}
                    height={13.1}
                  />
                )}
                <Grid4>
                  <ResponsiveImage4
                    src="/GI.png"
                    alt="Earning Icon"
                    width={106}
                    height={107}
                  />
                  <Grid5>
                    <h6>Grow your Money</h6>
                    <Box className="h7">
                      Simple & Verified strategies to Earn Passive Income
                    </Box>
                    <p>
                      Copy Trading and Trusted Analysis Trade, Save & Invest in
                      Crypto, FX, Stocks and more!
                    </p>
                  </Grid5>
                </Grid4>
              </GridCard>
            </Grid2>
          </GWrapper>
        </IconWrapper>
        <br />
        <br />

        <br />

        <LandingCardContainer5>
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
              <LandingCard2></LandingCard2>
              <LandingCardContainer2>
                <LandingCard>
                  <ResponsiveImage2
                    src="/landing/earn.svg"
                    alt="Earning Icon"
                    width={106}
                    height={107}
                  />
                  <TextContainer>
                    <h6>Earning</h6>
                    <p>Turn your skills into cash. Find work and get paid.</p>
                  </TextContainer>
                  <ResponsiveImage3
                    onClick={() => {
                      router.push("https://app.dollarapp.me/");
                    }}
                    src="/AR.png"
                    alt="Right arrow"
                    width={32.99}
                    height={16.47}
                  />
                </LandingCard>
                <LandingCard>
                  <ResponsiveImage2
                    src="/landing/growing.svg"
                    alt="Growing Money Icon"
                    width={106}
                    height={107}
                  />
                  <TextContainer>
                    <h6>Growing Money</h6>
                    <p>
                      Grow your wealth with ease. Copy successful traders,
                      invest in stocks & crypto.
                    </p>
                  </TextContainer>
                  <ResponsiveImage3
                    onClick={() => {
                      router.push("https://app.dollarapp.me/");
                    }}
                    src="/AR.png"
                    alt="Right arrow"
                    width={32.99}
                    height={16.47}
                  />
                </LandingCard>
                <LandingCard>
                  <ResponsiveImage2
                    src="/landing/learning.svg"
                    alt="Learning Icon"
                    width={106}
                    height={107}
                  />
                  <TextContainer>
                    <h6>Learning</h6>
                    <p>
                      Curated Content. Boost your skills to stay ahead of the
                      curve.
                    </p>
                  </TextContainer>
                  <ResponsiveImage3
                    onClick={() => {
                      router.push("https://app.dollarapp.me/");
                    }}
                    src="/AR.png"
                    alt="Right arrow"
                    width={32.99}
                    height={16.47}
                  />
                </LandingCard>
                <LandingCard>
                  <ResponsiveImage2
                    src="/landing/copy.svg"
                    alt="Copy Trading Icon"
                    width={106}
                    height={107}
                  />
                  <TextContainer>
                    <h6>Copy Trading</h6>
                    <p>
                      Effortless investing. Copy the pros, diversify your
                      portfolio and watch it grow.
                    </p>
                  </TextContainer>

                  <ResponsiveImage3
                    onClick={() => {
                      router.push("https://app.dollarapp.me/");
                    }}
                    src="/AR.png"
                    alt="Right arrow"
                    width={32.99}
                    height={16.47}
                  />
                </LandingCard>
              </LandingCardContainer2>
            </LandingCardContainer>
          </Box>
        </LandingCardContainer5>
      </LandingWrapper>
      <LandingFooter>
        <FooterFlexRow5>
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
              onClick={() => router.push("/about-us")}
            >
              <FooterText style={{ padding: "0" }}>About Us</FooterText>
              {isSmallScreen && (
                <ChevronRightIcon sx={{ width: "30px", color: "#393939" }} />
              )}
            </FooterFlexRow>
            <FooterFlexRow
              style={{ cursor: "pointer" }}
              onClick={() => router.push("/policy")}
            >
              <FooterText style={{ padding: "0" }}>Cookie Policy</FooterText>
              {isSmallScreen && (
                <ChevronRightIcon sx={{ width: "30px", color: "#393939" }} />
              )}
            </FooterFlexRow>
            <FooterFlexRow
              style={{ cursor: "pointer" }}
              onClick={() => router.push("/privacy")}
            >
              <FooterText style={{ padding: "0" }}>Privacy Policy</FooterText>
              {isSmallScreen && (
                <ChevronRightIcon sx={{ width: "30px", color: "#393939" }} />
              )}
            </FooterFlexRow>
          </FooterFlexColumn>
        </FooterFlexRow5>
        <FooterFlexRow2 style={{ justifyContent: "center", gap: "20px" }}>
          <Link
            href="https://chat.whatsapp.com/ErNgRq3TDDIAP1hu8g8ZLk"
            target="_blank"
          >
            <Image
              src="/socio-icons/whatsapp.svg"
              alt="logo"
              width={16}
              height={16}
            />
          </Link>
          <Link href="https://t.me/+9cETVWMPMHc5OGI0" target="_blank">
            <Image
              src="/socio-icons/telegram.svg"
              alt="logo"
              width={16}
              height={16}
            />
          </Link>
          <Link href="https://x.com/dollarapp260?s=21" target="_blank">
            <Image src="/socio-icons/X.svg" alt="logo" width={16} height={16} />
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
