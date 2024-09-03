import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import { styled } from "@mui/system";
import Image from "next/image";

import {
  Card,
  CardGrid,
  CardsContainer,
  CardsTitle,
  CardsTitle2,
  CardsWrapper,
} from "./styles";

const StyledBox = styled(Box)({
  backgroundColor: "#131316",
  padding: "5% 0",
});

const cardData = [
  {
    imgSrc: "/wallc1.svg",
    title: "Wallet",
    description:
      "Manage multiple currencies in one place.Access your crypto, Dollar and local currency ",
  },
  {
    imgSrc: "/earn1.svg",
    title: "Earn",
    description:
      "Discover money-making opportunities. Learn from experts and access to guides on how to earn Dollars.",
  },
  {
    imgSrc: "/swap1.svg",
    title: "Swap",
    description:
      "Swap your dollars for a variety of digital assets instantly and securely.",
  },
  {
    imgSrc: "/ct1.svg",
    title: "Copy trade",
    description:
      "Don't just trade, copy trade! Profit from the pros",
  },
];

const CardsSection = () => {
  return (
    <>
      <StyledBox id="cards-section">
        <CardsContainer>
          <CardsWrapper>
            <CardsTitle>Dollars In, Dollars Out.</CardsTitle>
            <CardsTitle2>Earn, grow and trade dollars.</CardsTitle2>
            <br />
            <CardGrid>
              {cardData.map((card, index) => (
                <Card key={index}>
                  <Image src={card.imgSrc} alt="card1" width={307} height={211}   />
                  <h1>{card.title}</h1>
                  <p>{card.description}</p>
                </Card>
              ))}
            </CardGrid>
          </CardsWrapper>
        </CardsContainer>
      </StyledBox>
    </>
  );
};

export default CardsSection;
