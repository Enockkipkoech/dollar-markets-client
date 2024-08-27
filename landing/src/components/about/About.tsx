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

const About = () => {
  const router = useRouter();

  const handleBackClick = () => {
    router.push("/");
  };
  return (
    <>
      <HeadMetaData pageTitle="About Us" />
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
                About Us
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
                Founded in Nairobi, Kenya, in February 2023, Dollars App is
                revolutionizing how individuals across the globe interact with
                their finances. Our team of passionate financial experts and
                tech innovators came together with a singular vision: to
                revolutionize how people across the globe interact with their
                money.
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
                Our Mission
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
                At Dollars App, we&apos;re on a mission to provide real-time,
                accessible financial solutions that enhance trust and foster
                innovation for individuals and businesses worldwide. We aim to
                simplify complex financial activities and empower users to take
                control of their money like never before.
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
                Our Vision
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
                We envision a world where anyone with a smartphone and internet
                access can participate in global financial markets, learn
                valuable skills and create sustainable income streams.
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
                The Challenge We Address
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
                Imagine an individual with access to a smartphone and Internet.
                Despite having these tools, they face limited opportunities to
                earn, learn and participate in global financial markets.
                Traditional barriers such as lack of knowledge, limited access
                to foreign currencies and absence of user-friendly platforms
                restrict their financial growth potential.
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
                Our Innovative Solution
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
                Dollars App empowers users to earn, learn and grow their wealth
                through a single Mega platform. We offer P2P transactions,
                financial education, copy trading and real-time currency
                exchange at competitive rates. Our all-in-one solution makes
                global financial opportunities accessible to anyone with a
                smartphone helping you thrive in today&apos;s economy.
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
                Why We Exist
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
                Our all-in-one platform combines earning, learning, trading, and
                saving features, accessible with just a smartphone and internet
                connection. We empower users to make informed financial
                decisions through education and guidance. While proudly African,
                our global reach caters to diverse financial needs worldwide.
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
                Our Utilities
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
                Dollars App ensures reliability and compliance through trusted
                partnerships with banks, forex shops and licensed financial
                service providers.
              </span>
            </Box>
          </AboutWrapper>
        </AboutContainer>
        <Footer />
      </Box>
    </>
  );
};

export default About;
