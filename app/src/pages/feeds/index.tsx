import DefaultLayout from "@/components/layouts";
import TraderNews from "@/components/sapp/TraderNews";
import {
  JoinCardContainer,
  NewsContainer,
  NewsWrapper,
} from "@/styles/news-styles";
import { Box } from "@mui/material";
import Image from "next/image";
import React from "react";

const index = () => {
  const cards = [
    {
      imageUrl: "https://s3.coinmarketcap.com/static-gravity/image/c4b83d9e900546448daa37ae0acc8241.jpg",
      text: "Urgent Update on BTC$BTC #Bitcoin will drop to $53,000 - $52,000 if this level does not hold.",
      name: "Laucrypto",
      username: "noreen",
      time: "2 mins",
      chart: "/TraderC.avif",
      verifyImageUrl: "/Verify.svg"
    },
    {
      imageUrl: "/Crypto.png",
      text: "Never forget the value of BTC$BTC started at zero. #CPI stats reflect that the USD has lost 90% of its value since 1971!",
      name: "Crypto Rand",
      username: "crypto",
      time: "20 mins",
      chart: "/TraderE.avif",
    },
    {
      imageUrl: "/Image.png",
      text: "#Jump #crypto unstakes $314.8M #Ethereum as #ETH drops 30%: What's going on?",
      name: "AMBCrypto",
      username: "lkop",
      time: "26 mins",
      chart: "/TraderE.avif",
    },
  ];
  return (
    <DefaultLayout>
      <JoinCardContainer
        sx={{
          background: "inherit",
          gap: "40px",
          justifyContent: "flex-start",
        }}
      >
        <Image src="/cube2.svg" alt="umbrella" width={125} height={176} />
        <Box>
          <span className="title">
            Stay Upto Date
            <br />
            with the Latest
            <br />
            Market feeds
          </span>
        </Box>
      </JoinCardContainer>
      <TraderNews title="" cards={cards} />
    </DefaultLayout>
  );
};

export default index;
