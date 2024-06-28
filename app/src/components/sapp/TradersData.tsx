import React from "react";
import {
  TraderCard,
  TraderCards,
  TraderContainer,
  TraderHeader,
  TraderInfo,
  TraderTitle,
} from "@/styles/sapp-styles/traderHeader-styles";
import DefaultLayout from "../layouts";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import Slider from "react-slick";
import TraderTags from "./TraderTags";
import Squads from "./Squads";
import TradeOffs from "./TradeOffs";
import TraderNews from "./TraderNews";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

const TradersData = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <DefaultLayout>
      <TraderContainer>
        <TraderHeader>
          <TraderTitle>Top 5 Traders this week</TraderTitle>
          {/* <Slider {...settings}> */}
          <TraderCards>
            <TraderCard>
              <TraderInfo>
                <div
                  style={{
                    borderRadius: "8px",
                    overflow: "hidden",
                    width: 70,
                    height: 70,
                  }}
                >
                  <Image
                    src="/Trader.jpg"
                    height={70}
                    width={70}
                    alt="profile"
                  />
                </div>
                <Box
                  sx={{
                    display: "flex",
                    gap: "5px",
                    flexDirection: "column",
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 700,
                      lineHeight: "20.83px",
                      letterSpacing: "-2%",
                      fontSize: "16px",
                      fontFamily: "Montserrat",
                    }}
                  >
                    #1
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 400,
                      fontSize: "16px",
                      fontFamily: "Montserrat",
                      lineHeight: "20.83px",
                      letterSpacing: "-2%",
                    }}
                  >
                    Jamal
                  </Typography>
                  <Typography
                    sx={{
                      color: "#575B66",
                      fontWeight: 400,
                      fontSize: "12px",
                      lineHeight: "16px",
                      fontFamily: "Montserrat",
                    }}
                  >
                    Crypto
                  </Typography>
                </Box>
              </TraderInfo>
              <Box>
                <Image
                  src="/TopTradersGraph.png"
                  height={50}
                  width={100}
                  alt="graph"
                />
              </Box>
              <Box
                sx={{ display: "flex", gap: "5px", flexDirection: "column" }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,
                    lineHeight: "20.83px",
                    letterSpacing: "-2%",
                    fontSize: "16px",
                    fontFamily: "Montserrat",
                  }}
                >
                  2,712.65
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    lineHeight: "20.83px",
                    letterSpacing: "-2%",
                    fontSize: "10px",
                    fontFamily: "Montserrat",
                    color: "#575B66",
                  }}
                >
                  PNL(USD)
                </Typography>
                <Typography
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontFamily: "Montserrat",
                    color: "#40BF6A",
                    fontWeight: 400,
                    fontSize: "12px",
                  }}
                >
                  <Image
                    src="/arrow-up.svg"
                    height={16}
                    width={16}
                    alt="upChevron"
                  />{" "}
                  +1.6%
                </Typography>
              </Box>
            </TraderCard>
          </TraderCards>
          {/* </Slider> */}
        </TraderHeader>
        <TraderTags />
        <Squads />
        <TradeOffs />
        <TraderNews />
      </TraderContainer>
    </DefaultLayout>
  );
};

export default TradersData;
