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
  padding: "15% 0 ",
});

const AboutWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  textAlign: "start",
  width: "90%",
  gap: "20px",
});

const Privacy = () => {
  const router = useRouter();

  const handleBackClick = () => {
    router.push("/");
  };

  return (
    <>
      <HeadMetaData pageTitle="Privacy Policies" />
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
                Privacy Policy for Dollar App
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
                This Privacy Policy outlines how Dollars App (&apos;we&apos;,
                &apos;us&apos;, &apos;our&apos;) collects, uses, stores, and
                protects your information when you use our services through the
                website [Website URL] and its related services
                (&apos;Service&apos;). By using our Service, you consent to the
                data practices described in this policy.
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
                Information Collection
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
                Personal Information: We collect information that identifies you
                as an individual. This includes, but is not limited to, your
                name, email address, contact details, and identification
                documents. Transactional Information: Details of transactions
                you carry out through our Service, including digital asset
                trades and currency exchanges. Technical Information: This
                includes your IP address, login data, browser type and version,
                time zone setting, browser plug-in types, operating system, and
                platform. Usage Data: Information about how you use our website
                and services. Cookies and Tracking: We use cookies and similar
                tracking technologies to track activity on our Service and store
                certain information.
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
                Use of Information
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
                Service Provision: To provide and maintain our Service.
                Verification and Compliance: For identity verification,
                compliance with legal obligations, and anti-fraud measures.
                Communication: To communicate with you about your account or our
                services. Service Improvement: To enhance the functionality and
                security of our services. Analytics and Reporting: For internal
                analysis and reporting purposes.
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
                Data Sharing and Disclosure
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
                Service Providers: We may employ third-party companies to
                facilitate our Service (e.g., data analysis, email delivery).
                Legal Requirements: We may disclose your information where
                required to do so by law or in response to valid requests by
                public authorities. Business Transfers: If we are involved in a
                merger, acquisition, or asset sale, your Personal Information
                may be transferred.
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
                Data Security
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
                Security Measures: We use robust security measures to protect
                your data from unauthorized access, alteration, disclosure, or
                destruction. Data Retention: We retain your Personal Information
                only for as long as necessary for the purposes set out in this
                Privacy Policy.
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
                Your Data Protection Rights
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
                Access and Update: You have the right to access, update or
                request deletion of your personal information. Consent
                Withdrawal: You can withdraw your consent at any time where we
                rely on your consent to process your personal information. Data
                Portability: You have the right to be provided with a copy of
                the information we have on you in a structured, machine-readable
                format.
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
                International Transfers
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
                Cross-Border Data Transfers: Information we collect may be
                transferred and processed in countries other than your home
                country. Safeguards: We ensure that all data transfers comply
                with applicable data protection laws and are secured.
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
                Cookies Policy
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
                Use of Cookies: We use cookies to enhance your experience,
                gather general visitor information, and track visits to our
                website. Control Cookies: You can choose to accept or decline
                cookies. Most web browsers automatically accept cookies, but you
                can usually modify your browser setting to decline cookies if
                you prefer.{" "}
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
                Changes to This Privacy Policy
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
                Policy Updates: We may update our Privacy Policy from time to
                time. We will notify you of any changes by posting the new
                Privacy Policy on this page. Acknowledgment of Changes: Your
                continued use of our Service after the posting of changes
                constitutes your acknowledgment of such changes.{" "}
              </span>
            </Box>
          </AboutWrapper>
        </AboutContainer>
        <Footer />
      </Box>
    </>
  );
};

export default Privacy;
