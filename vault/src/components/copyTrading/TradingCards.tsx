import React, { useEffect, useState } from "react";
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
} from "@/styles/CopyTrading/TradingCards-styles";
import Image from "next/image";
import { Box } from "@mui/material";

import { useReadContract, useWaitForTransactionReceipt } from "wagmi";
import Spinner from "../Spinner";
import { contracts } from "@/contracts/config";
import { VaultCopyTrade } from "./../../types";
import { formattedNumber } from "@/utils";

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

const TradingCards = () => {
  const [activeTrades, setActiveTrades] = useState(0);
  const [completedTrades, setCompletedTrades] = useState(0);
  const [pendingTrades, setPendingTrades] = useState(0);

  const { data: getCopyTrades } = useReadContract({
    address: contracts.vault.address!,
    abi: contracts.vault.abi,
    functionName: "getCopyTrades",
    args: [],
  });

  console.log("Data: ", getCopyTrades);

  const { data: vaultBalance } = useReadContract({
    address: contracts.vault.address!,
    abi: contracts.vault.abi,
    functionName: "totalBalance",
    args: [],
  });

  console.log("totalBalance: ", vaultBalance);

  useEffect(() => {
    let complete = 0;
    let pending = 0;
    let active = 0;
    getCopyTrades?.forEach((item: VaultCopyTrade) => {
      console.log("Item: ", item);
      if (Number(item.status) == 0) {
        active += 1;
      }
      if (Number(item.status) == 1) {
        pending += 1;
      }
      if (Number(item.status) == 2) {
        complete += 1;
      }
    });
    setCompletedTrades(complete);
    setPendingTrades(pending);
    setActiveTrades(active);
  }, [getCopyTrades]);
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
            <Cardsection>
              <CardTitle>Vault Balance</CardTitle>
              <CardContents>
                <CardData>
                  <CardValue>
                    $
                    {vaultBalance
                      ? formattedNumber(Number(vaultBalance!) / 10 ** 18)
                      : "0.0"}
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
              <CardTitle>Completed Trades</CardTitle>
              <CardContents>
                <CardData>
                  <CardValue>
                    {completedTrades}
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
                  <Image src="/svg/Earned.svg" height={20} width={20} alt="" />
                </IconCard>
              </CardContents>
            </Cardsection>

            <Cardsection>
              <CardTitle>Pending Trades</CardTitle>
              <CardContents>
                <CardData>
                  <CardValue>
                    {pendingTrades}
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
                  <Image src="/svg/Earned.svg" height={20} width={20} alt="" />
                </IconCard>
              </CardContents>
            </Cardsection>

            <Cardsection>
              <CardTitle>Active Trades</CardTitle>
              <CardContents>
                <CardData>
                  <CardValue>
                    {activeTrades}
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
                  <Image src="/svg/Earned.svg" height={20} width={20} alt="" />
                </IconCard>
              </CardContents>
            </Cardsection>
          </Box>
        </CardsSection>
      </TradingCardsWrapper>
    </TradingCardsContainer>
  );
};

export default TradingCards;
