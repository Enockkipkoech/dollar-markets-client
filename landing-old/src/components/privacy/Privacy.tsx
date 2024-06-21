import React from "react";
import DefaultLayout from "../layouts";
import { Box, IconButton } from "@mui/material";
import { styled } from "@mui/material";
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
  padding: "30% 0 ",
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
              display: "flex",
              gap: "10px",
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
              Privacy Policy for Dollar App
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
              This Privacy Policy outlines how Dollar App (&apos;we&apos;,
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
                fontFamily: "Inter",
                fontSize: "16px",
                fontWeight: "500",
                color: "#0063F5",
              }}
            >
              Information Collection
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
              Personal Information: We collect information that identifies you
              as an individual. This includes, but is not limited to, your name,
              email address, contact details, and identification documents.
              Transactional Information: Details of transactions you carry out
              through our Service, including digital asset trades and currency
              exchanges. Technical Information: This includes your IP address,
              login data, browser type and version, time zone setting, browser
              plug-in types, operating system, and platform. Usage Data:
              Information about how you use our website and services. Cookies
              and Tracking: We use cookies and similar tracking technologies to
              track activity on our Service and store certain information.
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
              Use of Information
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
              Service Provision: To provide and maintain our Service.
              Verification and Compliance: For identity verification, compliance
              with legal obligations, and anti-fraud measures. Communication: To
              communicate with you about your account or our services. Service
              Improvement: To enhance the functionality and security of our
              services. Analytics and Reporting: For internal analysis and
              reporting purposes.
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
              Data Sharing and Disclosure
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
              Service Providers: We may employ third-party companies to
              facilitate our Service (e.g., data analysis, email delivery).
              Legal Requirements: We may disclose your information where
              required to do so by law or in response to valid requests by
              public authorities. Business Transfers: If we are involved in a
              merger, acquisition, or asset sale, your Personal Information may
              be transferred.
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
              Data Security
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
              Security Measures: We use robust security measures to protect your
              data from unauthorized access, alteration, disclosure, or
              destruction. Data Retention: We retain your Personal Information
              only for as long as necessary for the purposes set out in this
              Privacy Policy.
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
              Your Data Protection Rights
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
              Access and Update: You have the right to access, update or request
              deletion of your personal information. Consent Withdrawal: You can
              withdraw your consent at any time where we rely on your consent to
              process your personal information. Data Portability: You have the
              right to be provided with a copy of the information we have on you
              in a structured, machine-readable format.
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
              International Transfers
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
              Cross-Border Data Transfers: Information we collect may be
              transferred and processed in countries other than your home
              country. Safeguards: We ensure that all data transfers comply with
              applicable data protection laws and are secured.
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
              Cookies Policy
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
              Use of Cookies: We use cookies to enhance your experience, gather
              general visitor information, and track visits to our website.
              Control Cookies: You can choose to accept or decline cookies. Most
              web browsers automatically accept cookies, but you can usually
              modify your browser setting to decline cookies if you prefer.{" "}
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
              Changes to This Privacy Policy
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
              Policy Updates: We may update our Privacy Policy from time to
              time. We will notify you of any changes by posting the new Privacy
              Policy on this page. Acknowledgment of Changes: Your continued use
              of our Service after the posting of changes constitutes your
              acknowledgment of such changes.{" "}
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

export default Privacy;
