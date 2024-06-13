import React from "react";
import {
  CardData,
  FollowBtn,
  IconWrapper,
  ImageWrapper,
  MainNews,
  NewsHeader,
  NewsSocials,
  NewsSubtitle,
  NewsUpdate,
  WorkOnlineBox,
  WorkOnlineCard,
  WorkOnlineCards,
  WorkOnlineContainer,
  WorkOnlineSort,
  WorkOnlineTitle,
  WorkOnlineWrapper,
} from "@/styles/workOnline/liveNews-styles";
import Image from "next/image";
import SocialMediaFeed from "../feedCard/socialMediaFeed";
import { Box } from "@mui/material";

const LiveNews = () => {
  return (
    <WorkOnlineContainer>
      <WorkOnlineWrapper>
        <WorkOnlineBox>
          <WorkOnlineTitle>Make Money</WorkOnlineTitle>
          <WorkOnlineSort>
            <Image src="/Sort.svg" height={20} width={18} alt="sortIcon" />
            &#xa0; Sort By
          </WorkOnlineSort>
        </WorkOnlineBox>
        <WorkOnlineCards>
          <WorkOnlineCard>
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
                    <NewsSubtitle >
                    Tuko.co.ke
                      <span>&#x0323; 3d</span>
                    </NewsSubtitle>
                  </NewsUpdate>
                  <FollowBtn>Follow +</FollowBtn>
                </NewsHeader>
                <MainNews>20 trustworthy online money making sites in Kenya in 2022</MainNews>
              </Box>
              <NewsSocials>
                <SocialMediaFeed
                  initialLikeCount={23}
                  initialMessageCount={12}
                  initialShareCount={32}
                  iconSize={20}
                  fontSize={12}
                  fontFamily="Arial"
                />
              </NewsSocials>
            </CardData>
          </WorkOnlineCard>
        </WorkOnlineCards>
      </WorkOnlineWrapper>
    </WorkOnlineContainer>
  );
};

export default LiveNews;
