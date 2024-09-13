import React from "react";
import { Box, IconButton } from "@mui/material";
import { styled } from "@mui/material";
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
                Welcome to Dollars App, where we believe financial freedom
                should be for everyone, not just the few. Founded by a
                passionate group of innovators and crypto enthusiasts in
                Nairobi, Dollars App is built with you in mind—whether you&apos;re
                just starting your financial journey or looking for new ways to
                grow.
              </span>
              <br />
              <br />
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92",
                }}
              >
                We are more than just another crypto platform. Dollars App is
                your gateway to earning, learning, and trading—all in one place,
                with no need to juggle multiple apps. It&apos;s designed to be
                simple, accessible, and empowering, so you can focus on what
                matters most: building wealth, one step at a time.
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
                We envision a world where anyone, anywhere, can participate in
                the global financial markets, regardless of experience or
                capital. With as little as $15 and a smartphone, you&apos;re eligible
                to join the world of crypto—Dollars App makes it that easy.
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
                Our mission is to provide an all-in-one platform that merges the
                power of crypto with the needs of everyday users. We&apos;re
                here to simplify complex financial processes, making them
                accessible to everyone. Whether you&apos;re looking to trade, earn
                through copy trading, or make instant peer-to-peer (iP2P)
                transactions, Dollars App puts it all at your fingertips—no
                delays, no hassle.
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
                Why Dollars App?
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
                Unlike other crypto exchanges and platforms, Dollars App brings
                all your crypto needs under one roof. Our iP2P feature allows
                you to pay through Mpesa, MoMo, or Airtel Money, with payment
                confirmations on the go and assets released instantly—forget
                about waiting 45 minutes for verification!
                <br />
                <br />
                And with our easy-to-use dashboards, copy trading is no longer a
                complicated affair. You can follow successful traders and grow
                your earnings with confidence, even if you&apos;re a complete
                novice.
                <br />
                <br />
                We know that crypto can be intimidating for many. But at Dollars
                App, we&apos;ve created a platform that demystifies the complex
                processes, offering a user-friendly experience that empowers you
                to make informed financial decisions. Whether you&apos;re an
                experienced trader or just starting out, we&apos;ve built a
                Dollars App to be your partner every step of the way.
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
                Our Commitment to You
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
                Dollars App was created for people like you—those who want to
                take control of their financial future without being held back
                by complicated systems or high entry barriers. We&apos;ve
                designed the platform to make crypto trading and financial
                growth accessible to everyone, regardless of their background,
                experience, or capital.
                <br />
                <br />
                We believe in the power of community and collaboration.
                That&apos;s why Dollars App isn&apos;t just a tool; it&apos;s a
                space for learning, growing, and sharing with others. Our
                vibrant community of users supports each other in their
                financial journeys, making crypto more approachable and
                rewarding than ever before.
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
                Built by Those Who&apos;ve Been There, for Those Ready to
                Succeed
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
                Dollars App isn&apos;t just another fintech product. It&apos;s a
                platform built by people who understand the challenges you face.
                We’ve experienced the frustrations of navigating multiple apps,
                long waiting times, and complex trading interfaces—and
                we&apos;ve solved them all in one place.
                <br />
                <br />
                We exist to help you thrive in the new financial world, by
                giving you the tools, knowledge, and opportunities to grow your
                wealth. Whether you&apos;re making your first trade, sending your
                first peer-to-peer payment, or diversifying your portfolio
                through copy trading, Dollars App is here to help you succeed.
                <br />
                <br />
                Join us and experience financial freedom like never before. Your
                journey starts here, and we&apos;re with you every step of the
                way.
              </span>
            </Box>
            {/* <Box>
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
            </Box> */}
          </AboutWrapper>
        </AboutContainer>
        <Footer />
      </Box>
    </>
  );
};

export default About;
