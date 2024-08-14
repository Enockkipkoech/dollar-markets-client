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
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
});

const IconInnerBox = styled(Box)({
  backgroundColor: "rgba(55, 65, 81, 0.20)",
  borderRadius: "10px",
  padding: "12px",
  marginBottom: "8px",
});

const IconText = styled(Typography)({
  color: " var(--Color-Grey-50, #F9FAFB)",
  fontSize: "12px",
  fontFamily: "DM Sans",
  fontWeight: 700,
});

const icons = [
  { src: "/icon-buttons/earn.svg", alt: "Earn Icon", text: "Earn" },
  { src: "/icon-buttons/wallet.svg", alt: "Wallet Icon", text: "Wallet" },
  { src: "/icon-buttons/swap.svg", alt: "Swap Icon", text: "Swap" },
  { src: "/icon-buttons/trade.svg", alt: "Trade Icon", text: "Trade" },
];

const IconsButtons = () => {
  return (
    <StyledBox id="icons-buttons">
      <h1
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
      <br />
      <Grid container spacing={2}>
        {icons.map((icon, index) => (
          <Grid item xs={6} key={index}>
            <IconBox>
              <IconInnerBox>
                <img src={icon.src} alt={icon.alt} width="24" height="24" />
              </IconInnerBox>
              <IconText>{icon.text}</IconText>
            </IconBox>
          </Grid>
        ))}
      </Grid>
    </StyledBox>
  );
};

export default IconsButtons;
