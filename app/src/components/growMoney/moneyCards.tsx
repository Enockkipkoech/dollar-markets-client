import React, { useEffect, useState } from "react";
import {
  ClassCard,
  CoinsCard,
  CopyCard,
  CryptoCard,
  IconWrapper,
  MCard,
  MoneyBox,
  MoneyBoxCards,
  MoneyContainer,
  MoneyTopic,
  ReturnsCard,
  Revcard,
  TextWrapper,
} from "@/styles/growMoney-styles";
import Image from "next/image";
import { useRouter } from "next/router";
import DefaultLayout from "../layouts";
import GiftCard from "./giftCardComponent";
import { Box, Button, keyframes, Modal, Typography } from "@mui/material";
import TraderNews from "../sapp/TraderNews";
import { Container, FlexRow } from "../mmcCard/CommonCard";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import CountdownTimer from "@/pages/gmc/CountdownTimer";
import { BlogsImgContainer } from "@/styles/OnlineWork-styles";
import { GuidesButton } from "@/styles/guides/guides-styles";
import Carousel from "./Carousel";
import { BlueButton } from "@/styles/Buttons";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";
import { useQuery } from "@apollo/client";
import { numberWithCommas } from "../rates-converter";
import { usePriceContext } from "@/context/PriceContext";


interface revCardDataProps {
  imageUrl: string;
  title: string;
  joined: number;
  rate: number;
  rateCount: number;
}
const cards = [
  {
    imageUrl: "/dollarApp.svg",
    text: "We are launching a platform to help share insights, ideas and strategies of making money on and off Dollars App. Coming Soon. Stay tune #Dollars #WealthCreation",
    name: "DollarsApp",
    username: "dollarsapp",
    time: "2m",
    verifyImageUrl: "/Verify.svg",
    chart: "/dollarLg.svg",
  },
];

const coinsCard = [
  {
    imageUrl: "/BTC1.png",
    title: "BTC",
    coin: "Bitcoin",
  },
  {
    imageUrl: "/ETH.png",
    title: "ETH",
    coin: "Ethereum",
  },
  {
    imageUrl: "/USDT.webp",
    title: "USDT",
    coin: "Tether",
  },
  {
    imageUrl: "/BNB.svg",
    title: "BNB",
    coin: "Binance Coin",
  },
  {
    imageUrl: "/SOL.svg",
    title: "SOL",
    coin: "Solana",
  },
  {
    imageUrl: "/USDC.webp",
    title: "USDC",
    coin: "USD Coin",
  },
];

const revCardData: revCardDataProps[] = [
  {
    imageUrl: "/bk.png",
    title: "Rev Transcribers",
    joined: 34,
    rate: 4.8,
    rateCount: 33,
  },
  {
    imageUrl: "/bk.png",
    title: "Rev Transcribers",
    joined: 34,
    rate: 4.8,
    rateCount: 33,
  },
  {
    imageUrl: "/bk.png",
    title: "Rev Transcribers",
    joined: 34,
    rate: 4.8,
    rateCount: 33,
  },
  {
    imageUrl: "/bk.png",
    title: "Rev Transcribers",
    joined: 34,
    rate: 4.8,
    rateCount: 33,
  },
];

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
`;

const CopyTradingModal = ({ open, onClose }) => {
  const router = useRouter();

  const handleNavigate = () => {
    onClose();
    router.push("/copytrading/proTraders");
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
          bgcolor: "background.paper",
          boxShadow: 24,
          p: 4,
          borderRadius: 2,
        }}
      >
        <Typography
          sx={{
            fontFamily: "DM Sans",
            fontWeight: 400,
            fontSize: "1rem",
            padding: "10px",
          }}
        >
          What is Copy Trading?
        </Typography>
        <Box
          sx={{
            position: "relative",
            paddingTop: "56.25%",
            height: 0,
            overflow: "hidden",
            backgroundColor: "#000",
            borderRadius: 2,
          }}
        >
          <iframe
            src="https://www.youtube.com/embed/9Enl-t3S1kM"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
            }}
            title="What is Copy Trading"
          ></iframe>
        </Box>
        <BlueButton
          fullWidth
          onClick={handleNavigate}
          sx={{
            mt: 2,
            color: "#000",
            fontFamily: "DM Sans",
            cursor: "pointer",
          }}
        >
          Skip
        </BlueButton>
      </Box>
    </Modal>
  );
};

const MoneyCards = () => {
  const { currency: selectedCurrency, convertPrice } = usePriceContext();
  const [modalOpen, setModalOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const hasSeenModal = localStorage.getItem("hasSeenCopyTradingModal");
    if (hasSeenModal) {
      setModalOpen(false);
    }
  }, []);

  const handleCopyTradingClick = () => {
    const hasSeenModal = localStorage.getItem("hasSeenCopyTradingModal");
    if (hasSeenModal) {
      router.push("/copytrade");
    } else {
      setModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    localStorage.setItem("hasSeenCopyTradingModal", "true");
  };

  const newCoinsCard = coinsCard.map((coin) => {
    const {
      data: cryptoRates,
      loading: isLoadingCryptoRates,
      error: cryptoError,
      refetch: refetchCryptoRates,
    } = useQuery(CURRENCY_RATES_CONVERTER, {
      variables: {
        input: {
          base_currency: coin.title,
          currency: selectedCurrency || "USD",
          value: "1",
        },
      },
    });

    useEffect(() => {
      const intervalId = setInterval(() => {
        refetchCryptoRates();
      }, 1000 * 60 * 60);

      return () => clearInterval(intervalId);
    }, [refetchCryptoRates]);

    return {
      ...coin,
      rate: cryptoRates?.currencyRate?.data?.value,
    };
  });

  return (
    <DefaultLayout>
      <MoneyContainer>
        <Typography
          sx={{
            fontFamily: "DM Sans",
            fontSize: "2rem",
            fontWeight: "600",
            marginTop: "2rem",
          }}
        >
          {" "}
          <span
            style={{
              color: "#D6FC3E",
            }}
          >
            Turn
          </span>{" "}
          Trade Moves into{" "}
          <span
            style={{
              color: "#D6FC3E",
            }}
          >
            Dollars
          </span>{" "}
        </Typography>
        <Typography sx={{ fontFamily: "DM Sans", padding: "10px 0" }}>
          Increase your Dollar balance through buying, selling on Instant peer
          to peer or copying trades in cryptocurrencies with our pro traders.
        </Typography>
        {/* <Carousel /> */}
        <Box
          sx={{
            padding: "2rem",
            display: "flex",
            justifyContent: "space-between",
            margin: "1rem 0",
            borderRadius: "10px",
            background: "#18181C",
          }}
        >
          <Box sx={{ fontFamily: "DM Sans", fontSize: "22px" }}>
            <span
              style={{
                color: "#D6FC3E",
              }}
            >
              Airdrops
              <br />
            </span>
            Sign Up bonuses
            <br /> & More
          </Box>
          <Image src="/grow.svg" alt="Airdrop" width={100} height={100} />
        </Box>
        <MoneyTopic sx={{ mt: 2, fontWeight: 700, fontSIie: "1.5rem" }}>
          Grow Your Money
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
        </MoneyTopic>
        <MoneyBoxCards>
          <MoneyBox onClick={handleCopyTradingClick}>
            <IconWrapper>
              <Image src="/Copy.svg" height={30} width={30} alt="" />
            </IconWrapper>
            <TextWrapper>Copy Trading</TextWrapper>
          </MoneyBox>
          <MoneyBox>
            <IconWrapper>
              <Image src="/Save.svg" height={30} width={30} alt="" />
            </IconWrapper>
            <TextWrapper>
              <span
                style={{
                  fontSize: "8px",
                  background: "#D6FC3E",
                  borderRadius: "2px",
                  color: "#000",
                  padding: "1px 3px",
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                Coming soon
              </span>{" "}
              Save & Earn <br />{" "}
            </TextWrapper>
          </MoneyBox>
          <MoneyBox onClick={() => router.push("/instant-pay")}>
            <IconWrapper>
              <Image src="/IP2P.svg" height={30} width={30} alt="" />
            </IconWrapper>
            <TextWrapper>IP2P</TextWrapper>
          </MoneyBox>
          <MoneyBox>
            <IconWrapper>
              <Image src="/Wallet.svg" height={30} width={30} alt="" />
            </IconWrapper>
            <TextWrapper>
              <span
                style={{
                  fontSize: "8px",
                  background: "#D6FC3E",
                  borderRadius: "2px",
                  color: "#000",
                  padding: "1px 3px",
                  display: "flex",
                  justifyContent: "flex-end",
                }}
              >
                Coming soon
              </span>{" "}
              Social Finance
            </TextWrapper>
          </MoneyBox>
        </MoneyBoxCards>
        <Box sx={{ marginY: 3 }}>
          <GiftCard
            title="Invite Your Friends"
            subtitle="Get $20 gift box"
            buttonText="Invite"
            imageUrl="/Prize.png"
            imageAlt="Prize Image"
          />
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <MoneyTopic>Markets preview</MoneyTopic>
          <Container sx={{ marginTop: "10px" }}>
            {newCoinsCard.map((coin, index) => (
              <CoinsCard key={index}>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <Image
                    src={coin.imageUrl}
                    alt="EthPic"
                    width={40}
                    height={40}
                  />
                  <Box sx={{ display: "flex", flexDirection: "column" }}>
                    <span className="title">{coin.title}</span>
                    <span className="coin">{coin.coin}</span>
                  </Box>
                </Box>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <span className="dollar">
                    
                    {numberWithCommas({
                      x: coin.rate,
                      decimal: 2,
                    })}
                  </span>
                  {/* <span
                    className="change"
                    style={{
                      color:
                        parseFloat(coin.change) > 0 ? "#40BF6A" : "#E25C5C",
                      display: "flex",
                      alignItems: "center"
                    }}
                  >
                    {parseFloat(coin.change) > 0 ? (
                      <>
                        <ArrowDropUpIcon />
                        {coin.change}
                      </>
                    ) : (
                      <>
                        <ArrowDropDownIcon />
                        {coin.change}
                      </>
                    )}
                  </span> */}
                </Box>
              </CoinsCard>
            ))}
          </Container>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            borderRadius: "8px",
            width: "100%",
            height: "81px",
            background: "#D6FC3E",
            gap: "24px",
            padding: "7px",
            marginY: 3,
          }}
        >
          <Image src="/tab.png" alt="tab" width={67} height={67} />
          <Typography
            sx={{
              fontSize: "16px",
              fontWeight: 500,
              color: "#131316",
              fontFamily: "DM Sans",
              width: "205px",
            }}
          >
            Think Social media, but for making money! Join now
            <span
              style={{
                fontSize: "8px",
                background: "#D6FC3E",
                borderRadius: "2px",
                color: "#000",
                padding: "1px 3px",
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              Coming soon
            </span>{" "}
          </Typography>
        </Box>
        <TraderNews cards={cards} />
        <CryptoCard sx={{ marginY: 3 }}>
          <span className="title">
            User Induction <br /> Hangout
          </span>
          <CountdownTimer />
        </CryptoCard>
        <ReturnsCard>
          <span className="saving">Saving made Easy</span>
          <span className="earn">Earn in Dollars. Save in Dollars.</span>
          <Box sx={{ paddingTop: "1rem" }}>
            <span className="return">Weekly High Returns</span>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span className="dollar">$1,328.87</span>
              <span className="change">
                <ArrowDropUpIcon /> +1.36%
              </span>
            </Box>
          </Box>
        </ReturnsCard>
        <ClassCard sx={{ marginY: 3 }}>
          <span className="title">
            Copy Trading <br /> Masterclass Sale
          </span>
          <Typography sx={{ fontFamily: "DM Sans" }}>
            Nairobi Street Kitchen
          </Typography>
          <Box
            sx={{
              fontSize: "12px",
              background: "#D6FC3E",
              borderRadius: "14px",
              color: "#000",
              maxWidth: "110px",
              fontWeight: 400,
              padding: "6px 0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: `${pulse} 1.5s ease infinite`,
              margin: "1rem 0 0 7px",
            }}
          >
            Coming soon
          </Box>{" "}
        </ClassCard>

        {/* <CopyCard sx={{ marginY: 3 }}>
          <span className="title">Copy Trading MasterclassSale</span>
          <span className="nairobi">Nairobi Street Kitchen</span>
        </CopyCard> */}
        {/* <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "7px",
            marginBottom: "10px",
            width: "100%",
            justifyContent: "center",
          }}
        >
          {revCardData.map((card, index) => (
            <Revcard key={index}>
              <BlogsImgContainer bgImage={card.imageUrl} />
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  flexDirection: "column",
                  gap: "6px",
                  padding: "2px 9px 10px 8px",
                }}
              >
                <span className="title">{card.title}</span>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <Box className="join">
                    <Image
                      src="/group.png"
                      alt="group"
                      width={33}
                      height={14}
                    />
                    {card.joined} joined
                  </Box>
                  <Box className="rate">
                    <Image
                      src="/guides/star.svg"
                      alt="star"
                      width={12}
                      height={12}
                    />
                    {card.rate} ({card.rateCount})
                  </Box>
                </Box>
                <GuidesButton sx={{ marginTop: "7px" }}>
                  <Box className="text">View</Box>
                  <Image
                    src="/guides/Arrowupright.svg"
                    alt="buttton txt"
                    width={14}
                    height={14}
                  />
                </GuidesButton>
              </Box>
            </Revcard>
          ))}
        </Box> */}
        <CopyTradingModal open={modalOpen} onClose={handleCloseModal} />
      </MoneyContainer>
    </DefaultLayout>
  );
};

export default MoneyCards;
