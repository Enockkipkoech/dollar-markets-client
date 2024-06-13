import React from "react";
import {
  CategoryText,
  CategoryTitle,
  TrendingBox,
  TrendingCard,
  TrendingCategory,
  TrendingContainer,
  TrendingTitle,
  TrendingWrapper,
} from "@/styles/workOnline/trendingNews-styles";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Image from "next/image";
import { Box } from "@mui/material";

interface NewsItem {
  icon: string;
  category: string;
  time: string;
  text: string;
}

const newsData: NewsItem[] = [
  {
    icon: "/NG.svg",
    category: "Nairobi Gossip",
    time: "1min",
    text: "Kenyan Prince flaunts Millions of Cash in his Mansion, Says Forex Trading is King",
  },
  {
    icon: "/KQ.svg",
    category: "Kenyans.co.ke",
    time: "23min",
    text: "Popular DJ reveals secrets to his success in the music industry",
  },
  {
    icon: "/NN.svg",
    category: "Nairobi News",
    time: "30min",
    text: "Local artist makes it big internationally, shares inspiring story",
  },
];

const TrendingNews: React.FC = () => {
  return (
    <TrendingContainer>
      <TrendingWrapper>
        <TrendingCard>
          <TrendingBox>
            <TrendingTitle>
              <Image src="/Fire.svg" height={15} width={15} alt="moreIcon" />
              <Box>Trending</Box>
            </TrendingTitle>
            <Box>
              <MoreHorizIcon style={{ color: "gray", fontSize: "15px" }} />
            </Box>
          </TrendingBox>
          {newsData.map((news, index) => (
            <TrendingCategory key={index}>
              <CategoryTitle>
                <Image src={news.icon} height={15} width={15} alt="moreIcon" />
                <Box>
                  {news.category}&#xa0;&#183;&#xa0;<span>{news.time}</span>{" "}
                </Box>
              </CategoryTitle>
              <CategoryText>{news.text}</CategoryText>
            </TrendingCategory>
          ))}
        </TrendingCard>
      </TrendingWrapper>
    </TrendingContainer>
  );
};

export default TrendingNews;
