import React from "react";
import {
  CardContents,
  CardData,
  CardPercentage,
  Cardsection,
  CardsSection,
  CardTitle,
  CardValue,
  IconCard,
  TradingCardsContainer,
  TradingCardsWrapper,
} from "@/styles/Withdraw-v2/TradingCards2-styles";
import Image from "next/image";
import { Box } from "@mui/material";

interface CardInfo {
  title: string;
  value: string;
  percentage: string;
  timeFrame: string;
  icon: string;
  valueColor: string;
  backgroundColor: string;
  showIn?: boolean;
}

const cardInfoArray: CardInfo[] = [
  {
    title: "Transfers",
    value: "$60, 123.43",
    percentage: "+11.5%",
    timeFrame: "24h",
    icon: "/svg/Transfers.svg",
    valueColor: "#00D25B",
    backgroundColor: "#FFCB6626",
    showIn: true,
  },
  {
    title: "Savings",
    value: "$150, 345.67",
    percentage: "+12.2%",
    timeFrame: "This Week",
    icon: "/svg/Savings.svg",
    valueColor: "#00D25B",
    backgroundColor: "#FC424A26",
  },
  {
    title: "Withdrawals",
    value: "$45, 678.90",
    percentage: "+36.2%",
    timeFrame: "This Month",
    icon: "/svg/Earned.svg",
    valueColor: "#00D25B",
    backgroundColor: "#00D25B26",
  },
];

const TradingCards2 = () => {
  return (
    <TradingCardsContainer>
      <TradingCardsWrapper>
        <CardsSection>
          <Box
            sx={{
              display: "flex",
              width: "100%",
              justifyContent: "space-between",
              overflowX: "auto",
            }}
          >
            {cardInfoArray.map((card, index) => (
              <Cardsection key={index}>
                <CardTitle>{card.title}</CardTitle>
                <CardContents>
                  <CardData>
                    <CardValue>
                      {card.value}
                      <span
                        style={{
                          color: card.valueColor,
                          fontFamily: "DM Sans",
                          fontWeight: 500,
                          fontSize: "14px",
                        }}
                      >
                        {card.percentage}
                      </span>
                    </CardValue>
                    <CardPercentage>
                      {card.percentage} {card.showIn && <>in</>}
                      <span
                        style={{
                          color: "#6C7293",
                          fontFamily: "DM Sans",
                          fontWeight: 500,
                          fontSize: "14px",
                        }}
                      >
                        &#xa0;{card.timeFrame}
                      </span>
                    </CardPercentage>
                  </CardData>
                  <IconCard sx={{ backgroundColor: card.backgroundColor }}>
                    <Image src={card.icon} height={20} width={20} alt="" />
                  </IconCard>
                </CardContents>
              </Cardsection>
            ))}
          </Box>
        </CardsSection>
      </TradingCardsWrapper>
    </TradingCardsContainer>
  );
};

export default TradingCards2;
