import React from "react";
import { Box, SxProps } from "@mui/material";
import Image from "next/image";
import {
  FollowBtn,
  IconWrapper,
  MainNews,
  NewsHeader,
  NewsSubtitle,
  NewsUpdate,
} from "@/styles/workOnline/liveNews-styles";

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
            {newsSubtitle}
            <span>.{newsSubtitleTime}</span>
          </NewsSubtitle>
        </NewsUpdate>
        <FollowBtn sx={{ color: textColor }}>Follow +</FollowBtn>
      </NewsHeader>
      <MainNews sx={{ color: textColor }}>{mainNews}</MainNews>
     
    </Box>
  );
};

export default NewsCard;
