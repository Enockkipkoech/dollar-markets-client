import React from "react";
import { Box, IconButton } from "@mui/material";
import { Typography, styled } from "@mui/material";

import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Link from "next/link";
import { useRouter } from "next/router";
import HeadMetaData from "../headMetaData";
import Navbar from "../navbar";
import Image from "next/image";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import Footer from "../footer";

const AboutContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  width: "100%",
  position: "relative",
  flexDirection: "column",
  padding: "15% 0 ",
  height: "100%",
});

const AboutWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  textAlign: "start",
  width: "90%",
  gap: "20px",
});

const Cookie = () => {
  const router = useRouter();
  const handleBackClick = () => {
    router.push("/");
  };
  return (
    <>
      <HeadMetaData pageTitle="Cookie Policies" />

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
                top: "0",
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
                Cookie Policy for Dollar App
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
                This Cookie Policy explains how Eqam Capital Limited
                (&apos;Dollar Markets Africa&apos;, &apos;we&apos;,
                &apos;us&apos;, or &apos;our&apos;) uses cookies and similar
                technologies to recognize you when you visit our website at
                [Website URL]. It explains what these technologies are and why
                we use them, as well as your rights to control our use of them.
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
                What are Cookies?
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
                Cookies are small data files that are placed on your computer or
                mobile device when you visit a website. Cookies are widely used
                by website owners in order to make their websites work, or to
                work more efficiently, as well as to provide reporting
                information.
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
                Why Do We Use Cookies?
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
                We use first-party and third-party cookies for several reasons.
                Some cookies are required for technical reasons in order for our
                website to operate, and we refer to these as
                &apos;essential&apos; or &apos;strictly necessary&apos; cookies.
                Other cookies enable us to track and target the interests of our
                users to enhance the experience on our website. Third parties
                serve cookies through our website for advertising, analytics,
                and other purposes.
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
                Types of Cookies We Use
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
                Essential Website Cookies: These cookies are strictly necessary
                to provide you with services available through our website and
                to use some of its features, such as access to secure areas.
                Performance and Functionality Cookies: These cookies are used to
                enhance the performance and functionality of our website but are
                non-essential to their use. However, without these cookies,
                certain functionality may become unavailable. Analytics and
                Customization Cookies: These cookies collect information that is
                used either in aggregate form to help us understand how our
                website is being used or how effective our marketing campaigns
                are, or to help us customize our website for you. Advertising
                Cookies: These cookies are used to make advertising messages
                more relevant to you. They perform functions like preventing the
                same ad from continuously reappearing, ensuring that ads are
                properly displayed, and in some cases selecting advertisements
                that are based on your interests.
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
                Control of Cookies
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
                Most web browsers are set to accept cookies by default. If you
                prefer, you can usually choose to set your browser to remove or
                reject browser cookies. Please note that if you choose to remove
                or reject cookies, this could affect the availability and
                functionality of our services.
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
                Web Beacons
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
                We may also use electronic images known as web beacons (also
                called pixel tags) on our website to help deliver cookies, count
                visits, understand usage and campaign effectiveness, and
                determine whether an email has been opened and acted upon.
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
                Third-Party Cookies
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
                In addition to our own cookies, we may also use various
                third-parties cookies to report usage statistics of the Service,
                deliver advertisements on and through the Service, and so on.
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
                Do Not Track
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
                Some browsers include the ability to transmit &apos;Do Not
                Track&apos; signals. As there is no uniform standard for this
                yet, our website does not currently respond to &apos;Do Not
                Track&apos; browser signals or mechanisms.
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
                Changes to the Cookie Policy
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
                We may update this Cookie Policy from time to time in order to
                reflect changes to the cookies we use or for other operational,
                legal, or regulatory reasons. Please therefore re-visit this
                Cookie Policy regularly to stay informed about our use of
                cookies and related technologies.{" "}
              </span>
            </Box>
          </AboutWrapper>
        </AboutContainer>
        <Footer />
      </Box>
    </>
  );
};

export default Cookie;
