import {
  CardContents,
  CardData,
  Cardsection,
  CardsSection,
  CardTitle,
  CardValue,
  IconCard,
  TradingCardsContainer,
  TradingCardsWrapper,
} from "@/styles/CopyTrading/TradingCards-styles";
import { Box } from "@mui/material";
import Image from "next/image";
import React from "react";

const IP2PEqamOverview = () => {
  return (
    <TradingCardsContainer>
      <TradingCardsWrapper>
        <CardsSection>
          <Box
            sx={{
              display: "flex",
              width: "100%",
              justifyContent: "space-around",
              overflowX: "auto",
            }}
          >
            <Cardsection>
              <CardTitle>Received Amount</CardTitle>
              <CardContents>
                <CardData>
                  <CardValue>
                    $ 0.00
                    <span
                      style={{
                        color: "#00D25B",
                        fontFamily: "DM Sans",
                        fontWeight: 500,
                        fontSize: "14px",
                      }}
                    >
                      {/* {card.percentage} */}
                    </span>
                  </CardValue>
                </CardData>
                <IconCard sx={{ backgroundColor: "#FFCB6626" }}>
                  <Image
                    src="/svg/Transfers.svg"
                    height={20}
                    width={20}
                    alt=""
                  />
                </IconCard>
              </CardContents>
            </Cardsection>
            <Cardsection>
              <CardTitle>Sell Amount</CardTitle>
              <CardContents>
                <CardData>
                  <CardValue>$ 0.00</CardValue>
                </CardData>
                <IconCard sx={{ backgroundColor: "#FFCB6626" }}>
                  <Image src="/svg/Earned.svg" height={20} width={20} alt="" />
                </IconCard>
              </CardContents>
            </Cardsection>

            <Cardsection>
              <CardTitle>Pending Order</CardTitle>
              <CardContents>
                <CardData>
                  <CardValue>2</CardValue>
                </CardData>
                <IconCard sx={{ backgroundColor: "#FFCB6626" }}>
                  <Image src="/svg/Earned.svg" height={20} width={20} alt="" />
                </IconCard>
              </CardContents>
            </Cardsection>

            <Cardsection>
              <CardTitle>Paid Order</CardTitle>
              <CardContents>
                <CardData>
                  <CardValue>1</CardValue>
                </CardData>
              </CardContents>
            </Cardsection>
          </Box>
        </CardsSection>
      </TradingCardsWrapper>
    </TradingCardsContainer>
  );
};

export default IP2PEqamOverview;
