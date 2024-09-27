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
  padding: "15% 0"
});

const AboutWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  textAlign: "start",
  width: "90%",
  gap: "20px"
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
            transform: "translateX(-50%)"
          },
          "@media (max-width: 599px)": {
            width: "100vw",
            left: "0",
            transform: "none"
          }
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
                gap: "10px"
              }}
            >
              <IoArrowBackCircleOutline />
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7"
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
                  color: "#F4F5F7"
                }}
              >
                About Us
              </h1>
              <br />
              <br />
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7"
                }}
              >
                Welcome to Dollars App!
              </h1>
              <br />
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92"
                }}
              >
                We believe financial freedom should be accessible to everyone,
                not just a select few. Founded by a passionate team of
                innovators and crypto enthusiasts in Nairobi, our platform is
                designed with you in mind—whether you&apos;re just starting your
                financial journey or seeking new ways to grow your wealth.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7"
                }}
              >
                More Than Just a Crypto Platform
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92"
                }}
              >
                <br />
                Dollars App is your all-in-one gateway to earning, learning, and
                trading—all in one place. No more juggling multiple apps; we
                simplify your experience, allowing you to focus on what truly
                matters: building your wealth, step by step.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7"
                }}
              >
                Our Vision
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92"
                }}
              >
                <br />
                We envision a world where anyone, anywhere can participate in
                the global financial markets, regardless of experience or
                capital. With just $35 and a smartphone, you&apos;re eligible to
                join the world of digital finance—Dollars App makes it that
                easy.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7"
                }}
              >
                Our Mission
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92"
                }}
              >
                <br />
                To merge the power of digital assets with the everyday needs of
                users like you: We simplify complex financial processes, making
                them accessible to everyone. Whether you&apos;re looking to
                trade, earn through copy trading, or make instant peer-to-peer
                (iP2P) transactions, Dollars App puts it all at your
                fingertips—no delays, no hassle.
              </span>
            </Box>

            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7"
                }}
              >
                Why Dollars App?
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92"
                }}
              >
                <br />
                Unlike other crypto exchanges and platforms, Dollars App is your
                gateway to endless possibilities. Our iP2P feature allows you to
                pay through your favourite mobile money wallet or bank, with
                instant payment confirmations and asset releases. Say goodbye to
                waiting times!
                <br />
                <br />
                With user-friendly dashboards, copy trading has never been
                easier. Follow successful traders and grow your earnings
                confidently, even if you&apos;re a complete novice.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7"
                }}
              >
                Demystifying Crypto
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92"
                }}
              >
                <br />
                We understand that crypto can be intimidating, especially for
                beginners. At Dollars App, we&apos;ve created a platform that
                simplifies the process, empowering you to make informed
                financial decisions. Whether you&apos;re an experienced trader
                or just starting out, we&apos;re here to support you every step
                of the way.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7"
                }}
              >
                Our Commitment to You
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92"
                }}
              >
                <br />
                Dollars App was created for individuals like you—those who want
                to take control of their financial future without being hindered
                by complex systems or high entry barriers. Our platform makes
                crypto trading and financial growth accessible to everyone,
                regardless of background or experience.
                <br />
                <br />
                We believe in the power of community. Dollars App isn&apos;t
                just a tool; it&apos;s a vibrant space for learning and sharing.
                Our community of users supports each other in their financial
                journeys, making crypto more approachable and rewarding than
                ever before.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7"
                }}
              >
                Built by Those Who&apos;ve Been There, for Your Success
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92"
                }}
              >
                <br />
                Dollars App isn&apos;t just another fintech product. It&apos;s
                built by people who understand the challenges you
                face—navigating multiple apps, long wait times, and complex
                interfaces. We&apos;ve solved these problems in one place.
                <br />
                <br />
                We exist to help you thrive in the new financial world by
                providing the tools, knowledge, and opportunities to grow your
                wealth.
              </span>
            </Box>
            <Box>
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#F4F5F7"
                }}
              >
                Experience Financial Freedom
              </h1>
              <span
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "14px",
                  fontWeight: "400",
                  color: "#8E8E92"
                }}
              >
                <br />
                Start your financial journey with dollars digital assets here!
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
