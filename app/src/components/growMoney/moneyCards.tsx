import React from "react";
import {
  CoinsCard,
  CopyCard,
  CryptoCard,
  IconWrapper,
  MoneyBox,
  MoneyBoxCards,
  MoneyContainer,
  MoneyTopic,
  ReturnsCard,
  TextWrapper
} from "@/styles/growMoney-styles";
import Image from "next/image";
import { useRouter } from "next/router";
import DefaultLayout from "../layouts";
import GiftCard from "./giftCardComponent";
import { Box, Typography } from "@mui/material";
import TraderNews from "../sapp/TraderNews";
import { Container } from "../mmcCard/CommonCard";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import CountdownTimer from "@/pages/gmc/CountdownTimer";

const cards = [
  {
    imageUrl: "/EthPic.jpg",
    text: "By the look of things, #Bitcoin may regain its ATH early July before breaking it. Fingers crossed",
    name: "Lil Madiba",
    username: "noreen",
    time: "2h",
    verifyImageUrl: "/Verify.svg",
    chart: "/TraderC.avif"
  }
];

const coinsCard = [
  {
    imageUrl: "/BTC1.png",
    title: "BTC",
    coin: "Bitcoin",
    dollar: "$64,209",
    change: "+0.5%"
  },
  {
    imageUrl: "/ETH.png",
    title: "ETH",
    coin: "Ethereum",
    dollar: "$34,209",
    change: "+0.5%"
  },
  {
    imageUrl: "/BTC1.png",
    title: "REV",
    coin: "Revian",
    dollar: "$129",
    change: "+0.5%"
  },
  {
    imageUrl: "/BTC.png",
    title: "BTC",
    coin: "Bitcoin",
    dollar: "$64,209",
    change: "-0.5%"
  }
];
const MoneyCards = () => {
  const router = useRouter();

  return (
    <DefaultLayout>
      <MoneyContainer>
        <MoneyTopic>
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
          <MoneyBox onClick={() => router.push("/copytrading/proTraders")}>
            <IconWrapper>
              <Image src="/Copy.svg" height={24} width={24} alt="" />
            </IconWrapper>
            <TextWrapper>Copy Trading</TextWrapper>
          </MoneyBox>
          <MoneyBox>
            <IconWrapper>
              <Image src="/Save.svg" height={24} width={24} alt="" />
            </IconWrapper>
            <TextWrapper>Save & Earn</TextWrapper>
          </MoneyBox>
          <MoneyBox onClick={() => router.push("/instant-pay/ip2p")}>
            <IconWrapper>
              <Image src="/IP2P.svg" height={24} width={24} alt="" />
            </IconWrapper>
            <TextWrapper>IP2P</TextWrapper>
          </MoneyBox>
          <MoneyBox onClick={() => router.push("/copytrading/miniapp")}>
            <IconWrapper>
              <Image src="/Wallet.svg" height={24} width={24} alt="" />
            </IconWrapper>
            <TextWrapper>Social Finance</TextWrapper>
          </MoneyBox>
        </MoneyBoxCards>
        <Box>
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
            {coinsCard.map((coin, index) => (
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
                  <span className="dollar">{coin.dollar}</span>
                  <span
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
                  </span>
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
            padding: "7px"
          }}
        >
          <Image src="/tab.png" alt="tab" width={67} height={67} />
          <Typography
            sx={{
              fontSize: "16px",
              fontWeight: 500,
              color: "#131316",
              fontFamily: "DM Sans",
              width: "205px"
            }}
          >
            Think Social media, but for making money! Join now
          </Typography>
        </Box>
        <TraderNews cards={cards} />
        <CryptoCard>
          <span className="title">
            Crypto Signals Super Flash Sale! 50% Off
          </span>
          <CountdownTimer initialTime={36000} />
        </CryptoCard>
        <ReturnsCard>
          <span className="saving">Saving made Easy</span>
          <span className="earn">Earn in Dollars. Save in Dollars.</span>
          <span className="return">Weekly High Returns</span>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between"
            }}
          >
            <span className="dollar">$1,328.87</span>
            <span className="change">
              <ArrowDropUpIcon /> +1.36%
            </span>
          </Box>
        </ReturnsCard>
        <CopyCard>
          <span className="title">Copy Trading MasterclassSale</span>
          <span className="nairobi">Nairobi Street Kitchen</span>
        </CopyCard>
      </MoneyContainer>
    </DefaultLayout>
  );
};

export default MoneyCards;
