import React from "react";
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
import CountUp from "react-countup";

const HeaderContent = () => {
  return (
    <HeaderContentContainer>
      <HeaderContentWrapper>
        <HeaderContentTitle>
          Earn <span style={{ color: "#D6FC3E" }}>Dollars</span> , through Copy
          Trading
        </HeaderContentTitle>
        <HeaderContentSubtitle>
          Go beyond solo trading and profit from the pros. Don't just trade,
          copy trade with the Experts!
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
              <CountUp end={4} duration={2} />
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
              <CountUp end={21} duration={2} />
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
              Copiers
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
              <CountUp
                start={0}
                end={1.2}
                duration={3}
                decimals={1}
                decimal="."
                prefix=""
                suffix="M USD"
                formattingFn={(value) => value.toFixed(1)}
              />
              M&nbsp; USD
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
              $<CountUp start={0} end={231} duration={3} separator="," />K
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
