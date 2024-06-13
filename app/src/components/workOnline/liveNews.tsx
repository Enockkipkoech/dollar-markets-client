import React from "react";
import {
  CardData,
  ImageWrapper,
  NewsSocials,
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
import NewsCard from "./newsCard";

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
              <NewsCard
                backgroundImage="/path/to/background.jpg"
                newsSubtitle="Tuko.co.ke"
                newsSubtitleTime="3d"
                mainNews="20 trustworthy online money making sites in Kenya in 2022"
              />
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
