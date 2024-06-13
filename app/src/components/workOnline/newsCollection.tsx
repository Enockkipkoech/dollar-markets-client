import React from "react";
import NewsCard from "./newsCard";
import {
  WorkOnlineContainer,
  WorkOnlineWrapper,
} from "@/styles/workOnline/liveNews-styles";

const NewsCollection = () => {
  return (
    <div>
      <WorkOnlineContainer>
        <WorkOnlineWrapper>
          <NewsCard
            backgroundImage="/TukoPic.png"
            newsSubtitle="Tuko.co.ke"
            newsSubtitleTime="3d"
            mainNews="20 trustworthy online money making sites in Kenya in 2022"
            textColor="#fff"
            padding={{ padding: "20px" }}
            subtitlePadding={{ padding: "10px 0" }}
          />
        </WorkOnlineWrapper>
      </WorkOnlineContainer>
    </div>
  );
};

export default NewsCollection;
