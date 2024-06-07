import React from "react";
import DefaultLayout from "../layouts";
import { Box, IconButton } from "@mui/material";
import { Typography, styled } from "@mui/material";
import {
  FooterFlexColumn,
  FooterFlexRow,
  FooterText,
  FooterText2,
  LandingFooter,
} from "@/styles/landing-styles";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Link from "next/link";
import { useRouter } from "next/router";
import HeadMetaData from "../headMetadata";
import TopNavbar from "../navbar/topNavbar";
import Image from "next/image";
import { IoArrowBackCircleOutline } from "react-icons/io5";

const AboutContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  width: "100%",
  position: "relative",
  flexDirection: "column",
  padding: "30% 0",
});

const AboutWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  textAlign: "start",
  width: "90%",
  gap: "20px",
});


const About = () => {
  const router = useRouter();

  const handleBackClick = () => {
    router.push("/");
  };
  return (
    <>
      <HeadMetaData pageTitle="About Us" />
      <TopNavbar />

      <AboutContainer>
        <AboutWrapper>
          <IconButton
            onClick={handleBackClick}
            sx={{
              position: "absolute",
              top: "50px",
              left: "10px",
              color: "#0063F5",
              display:"flex", 
              gap:"10px",
            }}

          >
            <IoArrowBackCircleOutline />
            <h1
              style={{
                fontFamily: "Inter",
                fontSize: "16px",
                fontWeight: "500",
                color: "#0063F5",
              }}
            >
             Back
            </h1>
          </IconButton>
          <Box>
            <h1
              style={{
                fontFamily: "Inter",
                fontSize: "16px",
                fontWeight: "500",
                color: "#0063F5",
              }}
            >
              About Dollar App
            </h1>
            <br />
            <span
              style={{
                fontFamily: "Montserrat",
                fontSize: "14px",
                fontWeight: "400",
                color: "#555555",
              }}
            >
              Dollar Appwas founded in Nairobi, Kenya, in February 2023 by a
              group of passionate financial experts and tech innovators. Today,
              we stand proud as a leading currency marketplace, trusted by
              clients across East Africa and beyond.
            </span>
          </Box>
          <Box>
            <h1
              style={{
                fontFamily: "Inter",
                fontSize: "16px",
                fontWeight: "500",
                color: "#0063F5",
              }}
            >
              Mission
            </h1>
            <span
              style={{
                fontFamily: "Montserrat",
                fontSize: "14px",
                fontWeight: "400",
                color: "#555555",
              }}
            >
              <br />
              Provide real-time and accessible currency exchange solution,
              enhancing trust and innovation for individuals and businesses
              worldwide.
            </span>
          </Box>
          <Box>
            <h1
              style={{
                fontFamily: "Inter",
                fontSize: "16px",
                fontWeight: "500",
                color: "#0063F5",
              }}
            >
              Vision
            </h1>
            <span
              style={{
                fontFamily: "Montserrat",
                fontSize: "14px",
                fontWeight: "400",
                color: "#555555",
              }}
            >
              <br />
              To empower global financial journeys and make currency exchange
              seamless.
            </span>
          </Box>
          <Box>
            <h1
              style={{
                fontFamily: "Inter",
                fontSize: "16px",
                fontWeight: "500",
                color: "#0063F5",
              }}
            >
              Problem Statement
            </h1>
            <span
              style={{
                fontFamily: "Montserrat",
                fontSize: "14px",
                fontWeight: "400",
                color: "#555555",
              }}
            >
              <br />
              Getting up to the minute, countrywise, dealer-specific exchange
              rates for most African currencies is difficult to impossible.
            </span>
          </Box>
          <Box>
            <h1
              style={{
                fontFamily: "Inter",
                fontSize: "16px",
                fontWeight: "500",
                color: "#0063F5",
              }}
            >
              The Solution: Dollar App
            </h1>
            <span
              style={{
                fontFamily: "Montserrat",
                fontSize: "14px",
                fontWeight: "400",
                color: "#555555",
              }}
            >
              <br />
              Our data tools & API deliver up-to-the-minute, best-case scenario,
              actionable exchange rates tailored to countries and institutions,
              keeping you informed.
            </span>
          </Box>
          <Box>
            <h1
              style={{
                fontFamily: "Inter",
                fontSize: "16px",
                fontWeight: "500",
                color: "#0063F5",
              }}
            >
              Why We Exist
            </h1>
            <span
              style={{
                fontFamily: "Montserrat",
                fontSize: "14px",
                fontWeight: "400",
                color: "#555555",
              }}
            >
              <br />
              Unlike online sources, which typically provide indicative rates
              that are often delayed by more than a day and applications that
              offer worst-case scenario rates fixed by the remittance company
              along with their margins.{" "}
            </span>
          </Box>
          <Box>
            <h1
              style={{
                fontFamily: "Inter",
                fontSize: "16px",
                fontWeight: "500",
                color: "#0063F5",
              }}
            >
              Our Utilities
            </h1>
            <span
              style={{
                fontFamily: "Montserrat",
                fontSize: "14px",
                fontWeight: "400",
                color: "#555555",
              }}
            >
              <br />
              Dollar markets partner with banks, forex shops and other licensed
              foreign exchange service providers, ensuring high data efficiency.{" "}
            </span>
          </Box>
        </AboutWrapper>
      </AboutContainer>
      <LandingFooter>
        <FooterFlexRow>
          <Image src="/Logo.svg" alt="logo" width={76} height={24.25} />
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
        </FooterFlexRow>
        <Box sx={{ width: "100%", border: "0.5px solid #DCD9CE" }}></Box>
        <FooterText2>
          © {new Date().getFullYear()} Dollar Markets. All rights reserved
        </FooterText2>
      </LandingFooter>
    </>
  );
};

export default About;
