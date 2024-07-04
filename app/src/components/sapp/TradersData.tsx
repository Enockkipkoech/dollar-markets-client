import React, { useEffect, useState } from "react";
import {
  TraderCard,
  TraderCards,
  TraderContainer,
  TraderHeader,
  TraderInfo,
  TraderTitle,
} from "@/styles/sapp-styles/traderHeader-styles";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import Slider from "react-slick";
import TraderTags from "./TraderTags";
import Squads from "./Squads";
import TradeOffs from "./TradeOffs";
import TraderNews from "./TraderNews";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

interface TraderData {
  rank: string;
  name: string;
  category: string;
  profileImageUrl: string;
  graphImageUrl: string;
  pnl: string;
  pnlLabel: string;
  change: string;
  changeIconUrl: string;
  changeColor: string;
}

const TradersData: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const traderData: TraderData[] = [
    {
      rank: "#1",
      name: "Jamal",
      category: "Crypto",
      profileImageUrl: "/Trader3.avif",
      graphImageUrl: "/TopTradersGraph.png",
      pnl: "2,712.65",
      pnlLabel: "PNL(USD)",
      change: "+1.6%",
      changeIconUrl: "/arrow-up.svg",
      changeColor: "#40BF6A",
    },
    {
      rank: "#2",
      name: "Sophia",
      category: "Stocks",
      profileImageUrl: "/Trader1.avif",
      graphImageUrl: "/TopTradersGraph.png",
      pnl: "1,528.75",
      pnlLabel: "PNL(USD)",
      change: "+0.4%",
      changeIconUrl: "/arrow-up.svg",
      changeColor: "#40BF6A",
    },
    {
      rank: "#3",
      name: "Abdi Tul",
      category: "Stocks",
      profileImageUrl: "/Trader4.png",
      graphImageUrl: "/TopTradersGraph.png",
      pnl: "1,528.75",
      pnlLabel: "PNL(USD)",
      change: "+0.9%",
      changeIconUrl: "/arrow-up.svg",
      changeColor: "#40BF6A",
    },
    {
      rank: "#4",
      name: "Kal MT",
      category: "Crypto",
      profileImageUrl: "/Trader5.avif",
      graphImageUrl: "/TopTradersGraph.png",
      pnl: "1,528.75",
      pnlLabel: "PNL(USD)",
      change: "+0.4%",
      changeIconUrl: "/arrow-up.svg",
      changeColor: "#40BF6A",
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prevSlide) =>
      prevSlide === traderData.length - 1 ? 0 : prevSlide + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prevSlide) =>
      prevSlide === 0 ? traderData.length - 1 : prevSlide - 1
    );
  };

  const cards = [
    {
      imageUrl: "/EthPic.jpg",
      text: "By the look of things, #Bitcoin may regain its ATH early July before breaking it. Fingers crossed",
      name: "Lil Madiba",
      username: "antonio",
      time: "23h",
    },
    {
      videoUrl: "https://www.youtube.com/watch?v=wQHK8VF8WHI",
      text: "Watch this interesting video about Bitcoin trends",
      name: "Crypto Guru",
      username: "cryptoguru",
      time: "2d",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <TraderContainer>
      <TraderHeader>
        <TraderTitle>
          <span className="blinking-circle"></span>
          Top Traders this week
          <picture>
            <source
              srcSet="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4b8/512.webp"
              type="image/webp"
            />
            <img
              src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4b8/512.gif"
              alt="💸"
              width="32"
              height="32"
            />
          </picture>
        </TraderTitle>
        {/* <Slider {...settings}> */}
        <TraderCards sx={{ gap: "14px" }}>
          <Box
            sx={{ display: "flex", overflow: "hidden", position: "relative" }}
          >
            {traderData.map((trader, index) => (
              <Box
                key={index}
                sx={{
                  minWidth: "100%",
                  gap: "1rem",
                  transition: "transform 0.5s ease-in-out",
                  transform: `translateX(-${currentSlide * 100}%)`,
                  padding: "7px 10px",
                }}
              >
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
                        src={trader.profileImageUrl}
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
                          fontFamily: "DM Sans",
                        }}
                      >
                        {trader.rank}
                      </Typography>
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: "16px",
                          fontFamily: "DM Sans",
                          lineHeight: "20.83px",
                          letterSpacing: "-2%",
                        }}
                      >
                        {trader.name}
                      </Typography>
                      <Typography
                        sx={{
                          color: "#575B66",
                          fontWeight: 400,
                          fontSize: "12px",
                          lineHeight: "16px",
                          fontFamily: "DM Sans",
                        }}
                      >
                        {trader.category}
                      </Typography>
                    </Box>
                  </TraderInfo>
                  <Box>
                    <Image
                      src={trader.graphImageUrl}
                      height={50}
                      width={100}
                      alt="graph"
                    />
                  </Box>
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
                        fontFamily: "DM Sans",
                      }}
                    >
                      {trader.pnl}
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        lineHeight: "20.83px",
                        letterSpacing: "-2%",
                        fontSize: "10px",
                        fontFamily: "DM Sans",

                        color: "#575B66",
                      }}
                    >
                      {trader.pnlLabel}
                    </Typography>
                    <Typography
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontFamily: "DM Sans",
                        color: trader.changeColor,
                        fontWeight: 400,
                        fontSize: "12px",
                      }}
                    >
                      <Image
                        src={trader.changeIconUrl}
                        height={16}
                        width={16}
                        alt="changeIcon"
                      />{" "}
                      {trader.change}
                    </Typography>
                  </Box>
                </TraderCard>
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
              {traderData.map((_, index) => (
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
        {/* </Slider> */}
      </TraderHeader>
      <Squads />
      <TradeOffs />
      <TraderTags />
      <TraderNews title="For You" cards={cards} />
    </TraderContainer>
  );
};

export default TradersData;
