import React from "react";
import {
  NewsBox,
  NewsCard,
  NewsContainer,
  NewsData,
  NewsLabel,
  NewsSubtitles,
  NewsText,
  NewsTitle,
  NewsWrapper,
} from "@/styles/news-styles";
import Image from "next/image";
import { Box } from "@mui/material";

type NewsItem = {
  title: string;
  time: string;
  category: string;
  content: string;
  image: string;
};

const NewsContentData: NewsItem[] = [
  {
    title: "Decrypt",
    time: "21 hours ago",
    category: "USD Coin",
    content:
      "Miami Crypto Aspirations Boosted by Borderless Capital's $25 Milion Fund",
    image: "/Box1.png",
  },
  {
    title: "Decrypt",
    time: "19 hours ago",
    category: "Bitcoin",
    content:
      "Bitcoin Mini Showdown Puts New York on Front Lines of a Green Fight",
    image: "/Box2.png",
  },
  {
    title: "Decrypt",
    time: "20 hours ago",
    category: "Bitcoin",
    content:
      "Bitcoin Price Volatility Reached Its Highest In A Year During May",
    image: "/Box3.png",
  },
  {
    title: "Decrypt",
    time: "21 hours ago",
    category: "Bitcoin",
    content: "Guggenheim’s New Fund May Seek Bitcoin Exposure",
    image: "/Box4.png",
  },
  {
    title: "Decrypt",
    time: "21 hours ago",
    category: "USD Coin",
    content:
      "Standard Chartered to launch institutional crypto brokerage and exchange in Europe",
    image: "/Box5.png",
  },
];

const NewsFeed = () => {
  return (
    <NewsContainer>
      <NewsWrapper>
        <NewsBox>
          <NewsTitle>News</NewsTitle>
          <NewsLabel>
            Latest
            <Image src="/sortIcon.svg" height={15} width={22} alt="latest" />
          </NewsLabel>
        </NewsBox>
        {NewsContentData.map((newsItem, index) => (
          <NewsCard key={index}>
            <NewsData>
              <NewsSubtitles>
                <Box>{newsItem.title}</Box>&#x2022;
                <Box>{newsItem.time}</Box>&#x2022;
                <Box sx={{ color: "#2752E7" }}>{newsItem.category}</Box>
              </NewsSubtitles>
              <NewsText>{newsItem.content}</NewsText>
            </NewsData>
            <Box>
              <Image src={newsItem.image} height={80} width={80} alt="news" />
            </Box>
          </NewsCard>
        ))}
      </NewsWrapper>
    </NewsContainer>
  );
};

export default NewsFeed;
