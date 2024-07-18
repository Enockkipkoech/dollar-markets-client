import React from "react";
import {
  CoinsCard,
  IconWrapper,
  MoneyBox,
  MoneyBoxCards,
  MoneyContainer,
  MoneyTopic,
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
    imageUrl: "/BTC.png",
    title: "BTC",
    coin: "Bitcoin",
    dollar: "$64,209",
    change: "+0.5%"
  },
  {
    imageUrl: "/BTC.png",
    title: "ETH",
    coin: "ethereum",
    dollar: "$34,209",
    change: "+0.5%"
  },
  {
    imageUrl: "/BTC.png",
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
                      color: parseFloat(coin.change) > 0 ? "#40BF6A" : "#E25C5C",display:"flex",alignItems:"center"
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

        <TraderNews cards={cards} />
      </MoneyContainer>
    </DefaultLayout>
  );
};

export default MoneyCards;
