import React from "react";
import {
  CategoryText,
  CategoryTitle,
  TrendingBox,
  TrendingCard,
  TrendingCategory,
  TrendingContainer,
  TrendingTitle,
  TrendingWrapper
} from "@/styles/workOnline/trendingNews-styles";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import Image from "next/image";
import { Box } from "@mui/material";
import {
  WorkOnlineCards,
  WorkOnlineCard,
  ImageWrapper,
  CardData,
  NewsHeader,
  NewsUpdate,
  IconWrapper,
  NewsSubtitle,
  FollowBtn,
  MainNews,
  NewsSocials
} from "@/styles/workOnline/liveNews-styles";
import SocialMediaFeed from "../feedCard/socialMediaFeed";
import NewsCollection from "./newsCollection";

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
    text: "Kenyan Prince flaunts Millions of Cash in his Mansion, Says Forex Trading is King"
  },
  {
    icon: "/KQ.svg",
    category: "Kenyans.co.ke",
    time: "23min",
    text: "Popular DJ reveals secrets to his success in the music industry"
  },
  {
    icon: "/NN.svg",
    category: "Nairobi News",
    time: "30min",
    text: "Local artist makes it big internationally, shares inspiring story"
  }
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
          <WorkOnlineCard sx={{ border: "none" }}>
            <ImageWrapper>
              <Image
                src="/TukoPic.png"
                layout="responsive"
                width={150}
                height={100}
                alt="profPic"
              />
            </ImageWrapper>
            <CardData>
              <Box>
                <NewsHeader>
                  <NewsUpdate>
                    <IconWrapper>
                      <Image
                        src="/TukoIcon.svg"
                        layout="fill"
                        objectFit="contain"
                        alt="icon"
                      />
                    </IconWrapper>
                    <NewsSubtitle>
                      Tuko.co.ke
                      <span>&#x0323; 3d</span>
                    </NewsSubtitle>
                  </NewsUpdate>
                  <FollowBtn>Follow +</FollowBtn>
                </NewsHeader>
                <MainNews>
                  20 trustworthy online money making sites in Kenya in 2022
                </MainNews>
              </Box>
              <NewsSocials>
                <SocialMediaFeed
                  initialLikeCount={23}
                  // initialMessageCount={12}
                  initialShareCount={32}
                  iconSize={20}
                  fontSize={12}
                  fontFamily="Arial"
                />
              </NewsSocials>
            </CardData>
          </WorkOnlineCard>
          <NewsCollection />
        </TrendingCard>
      </TrendingWrapper>
    </TrendingContainer>
  );
};

export default TrendingNews;
