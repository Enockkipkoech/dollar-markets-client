import React, { useEffect, useState } from "react";
import { TraderData } from "@/components/sapp/TradersData";
import { Box, Collapse, IconButton, Skeleton, Typography } from "@mui/material";
import { ExpandMore, ExpandLess } from "@mui/icons-material";
import withAuth from "@/wraps/withAuth";

const faqData = [
  {
    question: "What is copy trading?",
    answer:
      "Copy trading is a feature that allows you to automatically replicate the trades of experienced traders. It enables you to benefit from their expertise without needing to make trading decisions yourself.",
  },
  {
    question: "How does copy trading work?",
    answer:
      "When you choose to copy a trader, our system automatically mimics their trades in your account, proportional to your investment. When they open a position, a similar one opens in your account.",
  },
  {
    question: "Is copy trading safe?",
    answer:
      "While copy trading can reduce some risks associated with inexperience, all trading involves risk. Past performance doesn't guarantee future results. Always invest responsibly and within your means.",
  },
  {
    question: "Do I need any trading experience to start copy trading?",
    answer:
      "No, copy trading is designed to be accessible to beginners. However, understanding basic trading concepts is beneficial for managing your investments effectively.",
  },
  {
    question: "How much does copy trading cost?",
    answer:
      "Copy trading itself is free on DollarsApp. Standard trading fees apply to the copied trades. Some top traders may charge a success fee, which will be clearly indicated on their profile.",
  },
  {
    question: "Can I stop copying a trader at any time?",
    answer:
      "Yes, you can stop copying a trader after your  lock period has elapsed.",
  },
  {
    question: "What is the minimum amount required to start copy trading?",
    answer:
      "The minimum amount to start copy trading on DollarsApp is $50. Kindly note that the more you invest the more returns you get.",
  },
];

const Detailed = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const traderData: TraderData[] = [
    {
      rank: "#1",
      name: "Jamal",
      category: "Crypto",
      profileImageUrl: "/trader1.webp",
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
      profileImageUrl: "/trader4.webp",
      graphImageUrl: "/TopTradersGraph.png",
      pnl: "1,528.75",
      pnlLabel: "PNL(USD)",
      change: "+0.4%",
      changeIconUrl: "/arrow-up.svg",
      changeColor: "#40BF6A",
    },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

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
      {/* <TraderHeader>
        <TraderTitle sx={{ fontWeight: 400 }}>
          Top 5 Copy Traders this week
        </TraderTitle>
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
                      width={80}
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
      </TraderHeader> */}
      <Box sx={{ marginBottom: "2rem" }}>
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

        {loading
          ? Array.from(new Array(faqData.length)).map((_, index) => (
              <Box key={index} mb={2}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  borderRadius="8px"
                  sx={{
                    cursor: "pointer",
                    background: "#18181C",
                    padding: "12px 10px",
                  }}
                >
                  <Skeleton
                    variant="text"
                    width="80%"
                    sx={{
                      fontFamily: "DM Sans",
                      backgroundColor: "#28282B",
                      height: "50px"
                    }}
                  />
                  <Skeleton
                    variant="circular"
                    width={24}
                    height={24}
                    sx={{
                      backgroundColor: "#28282B",
                    }}
                  />
                </Box>
                <Collapse in={false}>
                  <Box borderRadius="8px">
                    <Skeleton
                      variant="text"
                      sx={{
                        fontFamily: "DM Sans",
                        fontSize: "14px",
                        padding: "10px 15px",
                        backgroundColor: "#28282B",
                      }}
                    />
                  </Box>
                </Collapse>
              </Box>
            ))
          : faqData.map((faq, index) => (
              <Box key={index} mb={2}>
                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  borderRadius="8px"
                  onClick={() => handleToggle(index)}
                  sx={{
                    cursor: "pointer",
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
                  <Box borderRadius="8px">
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
      {/* <Box sx={{ marginBottom: "2rem" }}>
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
      </Box> */}
    </Box>
  );
};

export default withAuth(Detailed);
