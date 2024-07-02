import {
  SquadTitle,
  SquadsContainer,
  TradeOffCard,
  TraderCards,
} from "@/styles/sapp-styles/traderHeader-styles";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

type TradeOff = {
  imgSrc: string;
  name: string;
  description: string;
  date: string;
  time: string;
};

const tradeOffsData: TradeOff[] = [
  {
    imgSrc: "/Winner.jpg",
    name: "Delano",
    description: "Trading Challenge",
    date: "Jun 21",
    time: "8:30 PM EAT",
  },
  {
    imgSrc: "/Winner.jpg",
    name: "Delano",
    description: "Trading Challenge",
    date: "Jun 21",
    time: "8:30 PM EAT",
  },
];

const TradeOffs = () => {
  const router = useRouter();

  return (
    <SquadsContainer>
      <SquadTitle>
        Trade-Offs <Image src="/Crystal.svg" height={17} width={15} alt="" />{" "}
      </SquadTitle>
      <TraderCards
        sx={{
          overflow: "auto",
          gap: "1rem",
          flexDirection: "row",
        }}
      >
        {tradeOffsData.map((tradeOff, index) => (
          <TradeOffCard
            key={index}
            onClick={() => router.push("/copytrading/hackathons")}
          >
            <Image
              src={tradeOff.imgSrc}
              height={70}
              width={200}
              alt={tradeOff.name}
            />
            <Box sx={{ padding: "10px 15px" }}>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "16px",
                  fontFamily: "Montserrat",
                }}
              >
                {tradeOff.name}
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "12px",
                  fontFamily: "Montserrat",
                  color: "#575B66",
                }}
              >
                {tradeOff.description}
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  color: "#575B66",
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{
                    display: "flex",
                    fontWeight: 400,
                    fontSize: "12px",
                    fontFamily: "Montserrat",
                  }}
                >
                  {tradeOff.date}
                </Typography>
                &#xa0; &#xb7; &#xa0;
                <Typography
                  sx={{
                    display: "flex",
                    fontWeight: 400,
                    fontSize: "12px",
                    fontFamily: "Montserrat",
                  }}
                >
                  {tradeOff.time}
                </Typography>
              </Box>
            </Box>
          </TradeOffCard>
        ))}
      </TraderCards>
    </SquadsContainer>
  );
};

export default TradeOffs;
