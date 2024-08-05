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
      imageUrl:
        "https://s3.coinmarketcap.com/static-gravity/thumbnail/large/cd4075bb4a9d46f1a8ec6046656dd19a.jpg",
      text: "Urgent Update on BTC$BTC #Bitcoin will drop to $53,000 - $52,000 if this level does not hold.",
      name: "Laucrypto",
      username: "noreen",
      time: "2 mins",
      chart:
        "https://s3.coinmarketcap.com/static-gravity/image/c4b83d9e900546448daa37ae0acc8241.jpg",
      verifyImageUrl: "/Verify.svg",
    },
    {
      imageUrl: "https://pbs.twimg.com/media/GUNU7hmWIAAAzs1.jpg",
      text: "Never forget the value of BTC$BTC started at zero. #CPI stats reflect that the USD has lost 90% of its value since 1971!",
      name: "Crypto Rand",
      username: "crypto",
      time: "20 mins",
      chart:
        "https://s3.coinmarketcap.com/static-gravity/image/6e7d8e965fb04e39ab5656a0aeacb229.png",
      verifyImageUrl: "/Verify.svg",
    },
    {
      imageUrl:
        "https://s3.coinmarketcap.com/static-crawl/image/hDsgvMfC/54d0322e-c08e-4654-a28a-1e8c45dd2ef2.webp",
      text: "#Jump #crypto unstakes $314.8M #Ethereum as #ETH drops 30%: What's going on?",
      name: "AMBCrypto",
      username: "lkop",
      time: "26 mins",
      chart:
        "https://s3.coinmarketcap.com/static-gravity/image/0dc65e74800e4aed9eb20da2a979dc2e.png",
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
