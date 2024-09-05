import {
  HeaderContentCard,
  HeaderContentContainer,
  HeaderContentNumbers,
  HeaderContentSubtitle,
  HeaderContentTitle,
  HeaderContentWrapper,
} from "@/styles/headerContent-styles";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";

const HeaderContent = () => {
  return (
    <HeaderContentContainer>
      <HeaderContentWrapper>
        <HeaderContentTitle>
          Earn <span style={{ color: "#D6FC3E" }}>Dollars</span> , through Copy
          Trading
        </HeaderContentTitle>
        <HeaderContentSubtitle>
          Follow and Imitate Pro Traders to Grow your Dollars with the Dollars
          App
        </HeaderContentSubtitle>
        <HeaderContentNumbers>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <span
              style={{
                color: "#D6FC3E",
                fontWeight: 700,
                fontFamily: "DM Sans",
                fontSize: "20px",
              }}
            >
              4
            </span>
            <Typography
              sx={{
                color: "#575B66",
                fontFamily: "DM Sans",
                fontWeight: 400,
                fontSize: "12px",
                lineHeight: "21px",
              }}
            >
              Pro Traders
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <span
              style={{
                color: "#D6FC3E",
                fontWeight: 700,
                fontFamily: "DM Sans",
                fontSize: "20px",
              }}
            >
              21
            </span>
            <Typography
              sx={{
                color: "#575B66",
                fontFamily: "DM Sans",
                fontWeight: 400,
                fontSize: "12px",
                lineHeight: "21px",
              }}
            >
              Traders
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <span
              style={{
                color: "#D6FC3E",
                fontWeight: 700,
                fontFamily: "DM Sans",
                fontSize: "20px",
              }}
            >
              1.2M USD
            </span>
            <Typography
              sx={{
                color: "#575B66",
                fontFamily: "DM Sans",
                fontWeight: 400,
                fontSize: "12px",
                lineHeight: "21px",
              }}
            >
              Volume
            </Typography>
          </Box>
        </HeaderContentNumbers>
        <HeaderContentCard>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography
              sx={{
                color: "#fff",
                fontFamily: "DM Sans",
                fontWeight: 500,
                fontSize: "18px",
                lineHeight: "28px",
              }}
            >
              Gains in 7 Days
            </Typography>
            <Typography
              sx={{
                color: "#D6FC3E",
                fontFamily: "DM Sans",
                fontWeight: 700,
                fontSize: "36px",
                lineHeight: "52px",
              }}
            >
              $231K
            </Typography>
          </Box>
          <Box>
            <Image src="/Dollar.svg" height={100} width={100} alt="Dollar" />
          </Box>
        </HeaderContentCard>
      </HeaderContentWrapper>
    </HeaderContentContainer>
  );
};

export default HeaderContent;
