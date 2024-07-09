import React, { useEffect, useState } from "react";
import {
  SquadTitle,
  SquadsContainer,
  TradeOffCard,
  TraderCards,
} from "@/styles/sapp-styles/traderHeader-styles";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/navigation";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

type TradeOff = {
  imgSrc: string;
  name: string;
  description: string;
  date: string;
  time: string;
};

const tradeOffsData: TradeOff[] = [
  {
    imgSrc: "/Hack3.webp",
    name: "EthSafari in Trading",
    description: "Trading Challenge",
    date: "Jun 21, 2024",
    time: "7 Days",
  },
  {
    imgSrc: "/iHub.webp",
    name: "iHub Hosts Traders",
    description: "Trading Challenge",
    date: "Jun 21",
    time: "8-6 PM",
  },
  {
    imgSrc: "/Winner.jpg",
    name: "Delano Sharks",
    description: "Trading Challenge",
    date: "Jun 21",
    time: "8:30 PM EAT",
  },
  {
    imgSrc: "/Hack2.jpg",
    name: "Delano",
    description: "Trading Challenge",
    date: "Jun 21",
    time: "8:30 PM EAT",
  },
];

const TradeOffs = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 3000);
    return () => clearInterval(interval);
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prevSlide) => (prevSlide + 1) % tradeOffsData.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prevSlide) =>
        (prevSlide - 1 + tradeOffsData.length) % tradeOffsData.length
    );
  };

  return (
    <SquadsContainer>
      <SquadTitle>
        Trade-Offs
        <picture>
          <source
            srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f48e/512.webp"
            type="image/webp"
          />
          <img
            src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f48e/512.gif"
            alt="💎"
            width="16"
            height="16"
          />
        </picture>{" "}
      </SquadTitle>
      <TraderCards
        sx={{
          gap: "1rem",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "flex",
            width: "100%",
            transition: "transform 0.5s ease-in-out",
            transform: `translateX(-${
              currentSlide * (100 / tradeOffsData.length)
            }%)`,
          }}
        >
          {tradeOffsData.map((tradeOff, index) => (
            <Box
              key={index}
              sx={{
                padding: "7px 10px",
                flexShrink: 0,
              }}
              onClick={() => router.push("/copytrading/hackathons")}
            >
              <TradeOffCard>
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
                      fontFamily: "DM Sans",
                    }}
                  >
                    {tradeOff.name}
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: "12px",
                      fontFamily: "DM Sans",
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
                        fontFamily: "DM Sans",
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
                        fontFamily: "DM Sans",
                      }}
                    >
                      {tradeOff.time}
                    </Typography>
                  </Box>
                </Box>
              </TradeOffCard>
            </Box>
          ))}
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 10px 15px 10px",
          }}
        >
          <Box sx={{ display: "flex", gap: "10px" }}>
            <Box
              sx={{
                borderRadius: "50%",
                padding: "1px 4px",
                background: "grey",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                width: 32,
                height: 32,
              }}
              onClick={prevSlide}
            >
              <ChevronLeftIcon sx={{ height: "20px", width: "20px" }} />
            </Box>
            <Box
              sx={{
                borderRadius: "50%",
                padding: "1px 4px",
                background: "grey",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                width: 32,
                height: 32,
              }}
              onClick={nextSlide}
            >
              <ChevronRightIcon sx={{ height: "20px", width: "20px" }} />
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "5px",
            }}
          >
            {tradeOffsData.map((_, index) => (
              <Box
                key={index}
                sx={{
                  borderRadius: index === currentSlide ? "15px" : "50%",
                  background: "grey",
                  height: "7px",
                  width: index === currentSlide ? "30px" : "7px",
                  transition: "width 0.6s",
                }}
              ></Box>
            ))}
          </Box>
        </Box>
      </TraderCards>
    </SquadsContainer>
  );
};

export default TradeOffs;
