import React, { useEffect, useState } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { TraderData } from "@/components/sapp/TradersData";
import {
  TraderCard,
  TraderCards,
  TraderHeader,
  TraderInfo,
  TraderTitle,
} from "@/styles/sapp-styles/traderHeader-styles";
import { Box, Collapse, IconButton, Typography } from "@mui/material";
import Image from "next/image";
import { ExpandMore, ExpandLess } from "@mui/icons-material";
import {
  CompBtn,
  CompeCard,
  CompSub,
  CompTitle,
} from "@/styles/sapp-styles/miniApp-styles";

const faqData = [
  {
    question: "What is copy trading?",
    answer:
      "Copy trading allows you to copy the trades of experienced traders in real-time.",
  },
  {
    question: "How does copy trading work?",
    answer:
      "You select a trader to follow, and your account automatically replicates their trades.",
  },
  {
    question: "Is copy trading safe?",
    answer:
      "While it can be profitable, copy trading carries risks, including potential losses.",
  },
  {
    question: "Do I need any trading experience to start copy trading?",
    answer:
      "No, copy trading is designed for beginners and experienced traders alike.",
  },
  {
    question: "How much does copy trading cost?",
    answer:
      "Costs vary by platform and trader, often including performance fees and spreads.",
  },
  {
    question: "Can I stop copying a trader at any time?",
    answer:
      "Yes, you can stop copying a trader and close any open trades at any time.",
  },
  {
    question: "What is the minimum amount required to start copy trading?",
    answer:
      "The minimum amount varies by platform but is generally between $100 and $500.",
  },
];

const Detailed = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
      username: "noreen",
      time: "2h",
      chart: "/TraderC.avif",
    },
    {
      videoUrl: "https://www.youtube.com/watch?v=wQHK8VF8WHI",
      text: "Watch this interesting video about Bitcoin trends",
      name: "Crypto Guru",
      username: "cryptoguruZ",
      time: "2 mints",
      chart: "/TraderE.avif",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(interval);
  }, []);
  return (
    <Box>
      <TraderHeader>
        <TraderTitle sx={{ fontWeight: 400 }}>
          Top 5 Copy Traders this week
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
      </TraderHeader>
      <Box sx={{ marginY: "2rem" }}>
        <Typography
          gutterBottom
          sx={{
            fontWeight: "700",
            fontFamily: "DM Sans",
            fontSize: "20px",
            color: "#F9FAFB",
            padding: "0 0 5px 5px",
          }}
        >
          FAQs
        </Typography>
        {faqData.map((faq, index) => (
          <Box key={index} mb={2}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              border={1}
              borderColor="grey.300"
              borderRadius="8px"
              onClick={() => handleToggle(index)}
              style={{
                cursor: "pointer",
                border: "none",
                gap: "2rem",
                background: "#18181C",
                padding: "12px 10px",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "DM Sans",
                  color: "#575B66",
                  fontWeight: 500,
                  fontSize: "12px",
                }}
              >
                {faq.question}
              </Typography>
              <IconButton edge="end">
                {openIndex === index ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
            </Box>
            <Collapse in={openIndex === index}>
              <Box borderTop={0} borderRadius="8px">
                <Typography
                  sx={{
                    fontFamily: "DM Sans",
                    fontSize: "14px",
                    padding: "10px 15px",
                  }}
                >
                  {faq.answer}
                </Typography>
              </Box>
            </Collapse>
          </Box>
        ))}
      </Box>
      <Box sx={{ marginBottom: "2rem" }}>
        <CompeCard sx={{ padding: "30px 20px" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <CompTitle>Invite Your Friends</CompTitle>
            <CompSub
              sx={{
                color: "#575B66",
                fontWeight: 400,
                width: "220px",
                paddingBottom: "1rem",
              }}
            >
              Get 10% in sign up bonuses when your referrals start copy trading
            </CompSub>
            <CompBtn>Invite</CompBtn>
          </Box>
          <Box sx={{ paddingRight: "1rem" }}>
            <Image src="/Prize.svg" height={100} width={70} alt="" />
          </Box>
        </CompeCard>
      </Box>
    </Box>
  );
};

export default Detailed;
