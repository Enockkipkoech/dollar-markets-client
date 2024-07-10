import React from "react";
import { Box, IconButton } from "@mui/material";
import { Typography, styled } from "@mui/material";
import { useRouter } from "next/router";
import HeadMetaData from "../headMetaData";
import Navbar from "../navbar";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import Footer from "../footer";

const AboutContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  width: "100%",
  position: "relative",
  flexDirection: "column",
  padding: "15% 0",
});

const AboutWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  textAlign: "start",
  width: "90%",
  gap: "20px",
});

const Terms = () => {
  const router = useRouter();

  const handleBackClick = () => {
    router.push("/");
  };
  return (
    <>
      <HeadMetaData pageTitle="Terms" />
      <Navbar />
      <Box
        sx={{
          position: "absolute !important",
          left: "50%",
          "@media (min-width: 600px)": {
            width: "396px",
            left: "50%",
            transform: "translateX(-50%)",
          },
          "@media (max-width: 599px)": {
            width: "100vw",
            left: "0",
            transform: "none",
          },
        }}
      >
        <AboutContainer>
          <AboutWrapper>
            <IconButton
              onClick={handleBackClick}
              sx={{
                position: "absolute",
                top: "0px",
                left: "10px",
                color: "#F4F5F7",
                display: "flex",
                gap: "10px",
              }}
            >
              <IoArrowBackCircleOutline />
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Back
              </h1>
            </IconButton>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Definitions
              </h1>
              <br />
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                &apos;The Company&apos;, &apos;Ourselves&apos;, &apos;We&apos;,
                &apos;Our&apos;, and &apos;Us&apos; refer to Eqam Capital
                Limited. &apos;Party&apos;, &apos;Parties&apos;, or
                &apos;Us&apos; refers to both the Client and ourselves.
                &apos;Service&apos; refers to the currency exchange and digital
                asset services provided by Dollar Markets Africa.
                &apos;User&apos;, &apos;You&apos;, and &apos;Your&apos; refers
                to the individual accessing our Service.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Registration and Account
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                <br />
                Users must register to access certain features of our Service.
                You agree to provide accurate, current, and complete information
                during registration. You are responsible for maintaining the
                confidentiality of your account.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Use of Service
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                <br />
                Our Service is available to users who are at least 18 years old.
                You agree to use our Service for lawful purposes only.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Currency Exchange and Digital Assets
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                <br />
                We provide real-time exchange rates and digital asset trading.
                We are not responsible for any losses due to market
                fluctuations.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Intellectual Property Rights
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                <br />
                All content on this website is the property of Eqam Capital
                Limited. You may not use, reproduce, or distribute our content
                without our permission.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Privacy Policy
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                <br />
                Our Privacy Policy explains how we handle your personal data. By
                using our Service, you agree to the collection and use of
                information in accordance with our Privacy Policy.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                API Use
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                <br />
                We provide an API for accessing our currency exchange data. API
                users must comply with our usage guidelines.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Disclaimers
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                <br />
                Our Service is provided &apos;as is&apos; without any
                warranties. We do not guarantee the accuracy or completeness of
                the information on our website
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Limitation of Liability
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                <br />
                Eqam Capital Limited shall not be liable for any direct,
                indirect, incidental, special, or consequential damages
                resulting from the use of our Service.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Indemnification
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                <br />
                You agree to indemnify and hold harmless Eqam Capital Limited
                from any claims arising from your use of our Service.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Changes to Terms and Conditions
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                <br />
                We reserve the right to modify these Terms at any time.
                Continued use of our Service after changes constitutes
                acceptance of the new Terms.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7",
                }}
              >
                Governing Law
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                <br />
                These Terms shall be governed by the laws of Kenya. Any disputes
                related to these Terms will be resolved in Kenyan courts.
              </span>
            </Box>
          </AboutWrapper>
        </AboutContainer>
        <Footer />
      </Box>
    </>
  );
};

export default Terms;
