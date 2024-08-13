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
  backgroundColor: "#131316",
});

const ProductsWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  textAlign: "start",
  width: "90%",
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
    margin: 0,
  },
  "& span": {
    fontSize: "36px",
    fontWeight: "700",
    color: "#FFF",
    fontFamily: "DM Sans",
    textAlign: "start",
    width: "100%",
    margin: 0,
  },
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
    fontFamily: "DM Sans",
  },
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
    width: "100%",
  },
  p: {
    fontSize: "14px",
    fontWeight: "400",
    color: "#BCB0C7",
    fontFamily: "DM Sans",
    textAlign: "start",
    width: "100%",
  },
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
            transform: "translateX(-50%)",
          },
          "@media (max-width: 599px)": {
            width: "100vw",
            left: "0",
            transform: "none",
          },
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
                gap: "10px",
              }}
            >
              <IoArrowBackCircleOutline />
              <h1
                style={{
                  fontFamily: "DM Sans",
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "#D6FC3E",
                }}
              >
                Back
              </h1>
            </IconButton>
            <Grid1>
              <Grid>
                <h1>Dollars App</h1>
                <span>Products</span>
              </Grid>
              <p>
                A digital wallet securely stores your assets, while swapping
                digital currencies enables instant exchanges, enhancing
                flexibility and global transactions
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
                Manage multiple currencies in one place. Access your crypto,
                Dollar and local currency wallets tailored to your country.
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
                Instantly swap assets peer-to-peer with real-time, secure and
                efficient transactions. Experience seamless, decentralized
                trading today.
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
                IP2P (Instant Peer-to-Peer) lets you trade cryptocurrencies
                directly with others in real-time. Transactions are executed
                instantly, without waiting for the counterparty. You can pay
                with Mpesa, Credit Cards, bank transfers or e-wallets. This
                platform offers fast, safe transactions using a peer-to-peer
                model .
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
              <p>coming soon</p>
            </Grid2>
          </ProductsWrapper>
        </ProductsContainer>
        <Footer />
      </Box>
    </>
  );
};

export default Products;
