/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { styled } from "@mui/system";

const StyledBox = styled(Box)({
  backgroundColor: "#131316",
  padding: "20px",
});

const IconBox = styled(Box)({
  backgroundColor: "#18181C",
  borderRadius: "8px",
  padding: "30px 16px",
  display: "flex",
  flexDirection: "column",
  alignItems: "start",
  justifyContent: "center",
  cursor: "pointer",
});

const IconInnerBox = styled(Box)({
  backgroundColor: "#26262C",
  borderRadius: "12px",
  padding: "12px",
  marginBottom: "8px",
  // border: "1px solid red",
});

const IconInnerBox2 = styled(Box)({
  gap: "8px",
  display: "flex",
  flexDirection: "column",
  alignItems: "start",
  justifyContent: "center",
});

const IconText = styled(Typography)({
  color: "var(--white, #FFF)",
  fontSize: "18px",
  fontFamily: "DM Sans",
  fontWeight: 700,
});

const IconText2 = styled(Typography)({
  color: "var(--white, #FFF)",
  fontSize: "12px",
  fontFamily: "DM Sans",
  fontWeight: 400,
});

const icons = [
  { src: "/icon-buttons/wallet.svg", alt: "Wallet Icon", text: "Wallet", text2: "Securely store assets, trade currencies, and manage transactions all in one place." },
  { src: "/icon-buttons/earn.svg", alt: "Earn Icon", text: "Earn", text2: "Boost your earnings effortlessly with our simple, rewarding dollar earning feature." },
  { src: "/icon-buttons/swap.svg", alt: "Swap Icon", text: "Swap", text2: "Quickly exchange currencies with ease using our seamless and efficient swap feature." },
  { src: "/icon-buttons/trade.svg", alt: "Trade Icon", text: "Trade", text2: "Trade currencies easily with advanced tools and real-time updates for optimal results." },
];

const IconsButtons = () => {
  return (
    <StyledBox id="icons-buttons">
      {/* <h1
        style={{
          color: "#FFF",
          fontSize: "24px",
          fontFamily: "DM Sans",
          fontWeight: 700,
        }}
      >
        Learn from the Best,{" "}
        <span
          style={{
            color: "#D6FC3E",
            fontSize: "24px",
            fontFamily: "DM Sans",
            fontWeight: 700,
          }}
        >
          Grow
        </span>{" "}
        <br />
        Your{" "}
        <span
          style={{
            color: "#D6FC3E",
            fontSize: "24px",
            fontFamily: "DM Sans",
            fontWeight: 700,
          }}
        >
          Dollars
        </span>{" "}
        Today
      </h1>
      <br /> */}
      <Grid container spacing={2}>
        {icons.map((icon, index) => (
          <Grid item xs={6} key={index}>
            <IconBox>
              <IconInnerBox>
                <img src={icon.src} alt={icon.alt} width="24" height="24" />
              </IconInnerBox>
              <IconInnerBox2>
              <IconText>{icon.text}</IconText>
              <IconText2>{icon.text2}</IconText2>
              </IconInnerBox2>
              
            </IconBox>
          </Grid>
        ))}
      </Grid>
    </StyledBox>
  );
};

export default IconsButtons;
