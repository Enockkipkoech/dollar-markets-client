import React from "react";
import {
  VContainer,
  VWrapper,
  VLogo,
  VContent,
  LearnMoreButton,
  PriceBox,
  CurrencyBox,
} from "./styles";
import { Box, Typography } from "@mui/material";
import Image from "next/image";

const ViewSection = () => {
  const scrollToIcons = () => {
    const iconsSection = document.getElementById("icons-buttons");
    if (iconsSection) {
      iconsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <VContainer>
      <VWrapper>
        <VLogo />
        <VContent>
          <CurrencyBox>
            <Image src="/dd.svg" height={3.7} width={9.9} alt="logo" />
            <Image src="/kf.svg" width={29} height={24} alt="flag" />
          </CurrencyBox>

          <PriceBox>
            <Image src="/live16.gif" height={18} width={18} alt="logo" />
            <Typography
              sx={{
                color: "#FFF",
                fontWeight: 500,
                fontSize: "36px",
                fontFamily: "DM Sans",
              }}
            >
              129.34
            </Typography>
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "normal",
              }}
            >
              <span style={{ color: "#D6FC3E" }}>KES/</span> <br />
              <span style={{ color: "#FFF" }}>$ USD</span>
            </Typography>
          </PriceBox>
        </VContent>
        <LearnMoreButton onClick={scrollToIcons}>
          <Typography
            sx={{
              color: "#FFF",
              fontWeight: 500,
              fontSize: "10px",
              fontFamily: "DM Sans",
            }}
          >
            Learn More
          </Typography>
          <Image src="/ad.svg" height={47} width={47} alt="Arrow Down" />
        </LearnMoreButton>
      </VWrapper>
    </VContainer>
  );
};

export default ViewSection;