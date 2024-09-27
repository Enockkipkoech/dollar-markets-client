import React from "react";
import { Box, IconButton } from "@mui/material";
import { Typography, styled } from "@mui/material";
import { useRouter } from "next/router";
import HeadMetaData from "../headMetaData";
import Navbar from "../navbar";
import Footer from "../footer";
import Image from "next/image";
import { text } from "stream/consumers";
import { IoArrowBackCircleOutline } from "react-icons/io5";

const ProductsContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  width: "100%",
  position: "relative",
  flexDirection: "column",
  padding: "15% 0",
  backgroundColor: "#131316"
});

const ProductsWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  textAlign: "start",
  width: "90%"
});

const Grid = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "center",
  width: "100%",
  h1: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#D6FC3E",
    fontFamily: "DM Sans",
    textAlign: "start",
    width: "100%",
    margin: 0
  },
  "& span": {
    fontSize: "36px",
    fontWeight: "700",
    color: "#FFF",
    fontFamily: "DM Sans",
    textAlign: "start",
    width: "100%",
    margin: 0
  }
});

const Grid1 = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "center",
  gap: "20px",
  width: "100%",
  p: {
    fontSize: "15.125px",
    fontWeight: "400",
    color: "var(--delta-app-chatelle, #BCB0C7)",
    fontFamily: "DM Sans"
  }
});

const Grid2 = styled(Box)({
  display: "flex",
  background: "#18181C",
  borderRadius: "16px",
  padding: "24px",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  gap: "20px",
  marginTop: "50px",
  h1: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#FFF",
    fontFamily: "DM Sans",
    textAlign: "start",
    width: "100%"
  },
  p: {
    fontSize: "14px",
    fontWeight: "400",
    color: "#BCB0C7",
    fontFamily: "DM Sans",
    textAlign: "start",
    width: "100%"
  }
});

const Products = () => {
  const router = useRouter();

  const handleBackClick = () => {
    router.push("/");
  };
  return (
    <>
      <HeadMetaData pageTitle="Our Products" />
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
        <ProductsContainer>
          <ProductsWrapper>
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
                  color: "#D6FC3E"
                }}
              >
                Back
              </h1>
            </IconButton>
            <Grid1>
              <Grid>
                <h1>Dollars App</h1>
                <span>Ecosystem</span>
              </Grid>
              <p>
                Dollars App simplifies financial activities through empowering
                users to manage their money effortlessly by integrating iP2P
                transactions, copy trading, educational resources, social
                finance, and saving opportunities—all in one place.
              </p>
            </Grid1>
            <Grid2>
              <Image
                src="/wallet.svg"
                alt="Dollar Wallet"
                width={126}
                height={151}
              />
              <h1>Dollar Wallet</h1>
              <p>
                Our multi-currency wallet feature allows users to manage various
                currencies in one place, providing access to crypto, dollars,
                and local currency wallets tailored to each user&apos;s country.
              </p>
            </Grid2>
            <br />
            <Grid2>
              <Image
                src="/cSwap.svg"
                alt="Dollar Wallet"
                width={248}
                height={124}
              />
              <h1>Dollar Swap</h1>
              <p>
                The Swap Feature allows users to instantly and effortlessly
                exchange between different currencies at competitive rates. It
                offers secure, real-time transactions for efficient trading.
                Users can directly swap assets with each other on the platform.
              </p>
            </Grid2>
            <br />

            <Grid2>
              <Image
                src="/switch.svg"
                alt="Dollar Wallet"
                width={270}
                height={109}
              />
              <h1>ip2p</h1>
              <p>
                Our IP2P (Instant Peer-to-Peer) feature facilitates direct,
                real-time cryptocurrency trading between users, offering a
                convenient and efficient method for buying and selling digital
                assets.
              </p>
            </Grid2>
            <br />

            <Grid2>
              <Image
                src="/copy.svg"
                alt="Dollar Wallet"
                width={270}
                height={109}
              />
              <h1>Copy trading </h1>
              <p>
                This feature allows you to automatically replicate the trades of
                top-performing traders, benefiting from their expertise without
                having to make every decision yourself.
              </p>
            </Grid2>
            <br />

            <Grid2>
              <Image
                src="/se.svg"
                alt="Dollar Wallet"
                width={162}
                height={180}
              />
              <h1>Save & Earn</h1>
              <p>(Coming Soon) </p>
              <p>
                This feature will help you maximize your earnings effortlessly
                by enabling you to save securely.
              </p>
            </Grid2>
          </ProductsWrapper>
        </ProductsContainer>
        <Footer />
      </Box>
    </>
  );
};

export default Products;
