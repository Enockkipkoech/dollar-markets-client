import React from "react";
import { Box, SxProps } from "@mui/material";
import Image from "next/image";
import {
  FollowBtn,
  IconWrapper,
  MainNews,
  NewsHeader,
  NewsSocials,
  NewsSubtitle,
  NewsUpdate,
} from "@/styles/workOnline/liveNews-styles";
import WorkSocials from "./workSocials";

interface NewsCardProps {
  backgroundImage?: string;
  newsSubtitle: string;
  newsSubtitleTime: string;
  mainNews: string;
  padding?: SxProps;
  textColor?: string;
  subtitlePadding?: SxProps;
}

const NewsCard: React.FC<NewsCardProps> = ({
  backgroundImage,
  newsSubtitle,
  newsSubtitleTime,
  mainNews,
  textColor = "#000",
  padding = {},
  subtitlePadding = {},
}) => {
  return (
    <Box
      sx={{
        position: "relative",
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: "10px",
        color: textColor,
        ...padding,
        height: "auto",
        width:"auto",
        
      }}
    >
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
          <NewsSubtitle sx={{ ...subtitlePadding, color: textColor }}>
            {newsSubtitle}&#xa0;
            <span> &#183; &#xa0;{newsSubtitleTime}</span>
          </NewsSubtitle>
        </NewsUpdate>
        <FollowBtn sx={{ color: textColor }}>Follow +</FollowBtn>
      </NewsHeader>
      <MainNews
        sx={{ color: textColor, fontSize: "1rem", padding: "0 0 1.5rem 0" }}
      >
        {mainNews}
      </MainNews>
      <NewsSocials>
        <WorkSocials
          initialLikeCount={12}
          initialMessageCount={10}
          initialShareCount={5}
          iconSize={20}
          fontSize={12}
          fontFamily="Arial"
        />
      </NewsSocials>
    </Box>
  );
};

export default NewsCard;
