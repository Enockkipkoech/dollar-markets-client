import { TraderData } from "@/components/sapp/TradersData";
import { BlueButton } from "@/styles/Buttons";
import { JoinCardContainer } from "@/styles/news-styles";
import {
  TraderCard,
  TraderCards,
  TraderHeader,
  TraderInfo,
  TraderTitle,
} from "@/styles/sapp-styles/traderHeader-styles";
import { Box, styled, Typography } from "@mui/material";
import Image from "next/image";
import React, { useState } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Squads from "@/components/sapp/Squads";
import { FlexRowItems } from "@/styles/account-styles";
import { CryptoTable } from "@/components/landing-section";

export const Title = styled(Typography)(() => ({
  fontWeight: 700,
  fontFamily: "DM Sans",
  fontSize: "18px",
}));

const Homepage3 = () => {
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

  return (
    <Box>
      <Box sx={{ width: "100%", marginTop: "20px" }}>
        <JoinCardContainer
          sx={{
            display: "flex",
            justifyContent: "space-between",
            background: "none",
          }}
        >
          <Box sx={{ paddingLeft: "20px" }}>
            <Title>
              Get Rewarded
              <br />
              for using
              <br />
              Dollars App
            </Title>
          </Box>
          <Image src="/cube.svg" alt="umbrella" width={145} height={192} />
        </JoinCardContainer>
      </Box>
      <Box
        sx={{
          marginY: 4,
          background: "#18181C",
          borderRadius: "16px",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "2.5rem",
        }}
      >
        <Box
          sx={{
            fontSize: "36px",
            fontWeight: 700,
            fontFamily: "DM Sans",
            lineHeight: "46.87px",
          }}
        >
          Learn,{" "}
          <span
            style={{
              fontFamily: "DM Sans",
              fontSize: "36px",
              color: "#D6FC3E",
            }}
          >
            Earn <br />
          </span>{" "}
          Online{" "}
        </Box>
        <Typography
          sx={{
            fontFamily: "DM Sans",
            fontWeight: 400,
            fontSize: "18px",
            lineHeight: "27px",
          }}
        >
          You're One Step Away from Making your First Dollar with <br /> Dollars
          App
        </Typography>
        <BlueButton
          sx={{
            fontFamily: "DM Sans",
            fontWeight: 700,
            fontSize: "14px",
            color: "#131316",
          }}
        >
          Get Started Now
        </BlueButton>
      </Box>
      <Box sx={{ width: "100%" }}>
        <JoinCardContainer
          sx={{
            display: "flex",
            gap: "1rem",
            width: "100%",
            background: "none",
          }}
        >
          <Image src="/cube2.svg" alt="umbrella" width={145} height={192} />
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "2.5rem",
            }}
          >
            <Title>Experience instant Peer-to-Peer Trading</Title>
            <Title
              sx={{
                color: "#D6FC3E",
              }}
            >
              Try Our iP2P
            </Title>
          </Box>
        </JoinCardContainer>
        <FlexRowItems
          sx={{
            display: "flex",
            background: "#1E1E24",
            padding: "35px 25px",
            borderRadius: "8px",
            gap: "15px",
            mt: "20px",
            mb: "20px",
            h1: {
              fontFamily: "DM Sans",
              weight: "700",
              color: "#D6FC3E",
              fontSize: "16px",
            },
          }}
        >
          <img src="/homepage2/CartIcon.svg" alt="" />
          <h1>Bulk Trading Trading via Our OTC channel</h1>
        </FlexRowItems>

        <CryptoTable />
        <br />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "20px",
          }}
        >
          <TraderHeader>
            <TraderTitle>Top Traders</TraderTitle>
            {/* <Slider {...settings}> */}
            <TraderCards sx={{ gap: "14px" }}>
              <Box
                sx={{
                  display: "flex",
                  overflow: "hidden",
                  position: "relative",
                }}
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
                            height={60}
                            width={60}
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
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Image
                          src={trader.graphImageUrl}
                          height={40}
                          width={60}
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
          </TraderHeader>
          <Squads />
        </Box>
      </Box>
    </Box>
  );
};

export default Homepage3;
