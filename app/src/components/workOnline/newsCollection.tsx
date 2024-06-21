import React, { useCallback, useRef, useState } from "react";
import NewsCard from "./newsCard";
import {
  WorkOnlineContainer,
  WorkOnlineWrapper,
  CarouselContainer,
} from "@/styles/workOnline/liveNews-styles";
import {
  CarouselCustomDotsContainer,
  CarouselItem,
} from "@/styles/pwaHome.styles";

import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { Box } from "@mui/material";

const newsData = [
  {
    backgroundImage: "/money.png",
    newsSubtitle: "Tuko.co.ke",
    newsSubtitleTime: "3d",
    mainNews: "20 trustworthy online money making sites in Kenya in 2022",
    textColor: "#fff",
    padding: { padding: "20px" },
    subtitlePadding: { padding: "10px 0" },
  },
  {
    backgroundImage: "/TukoPic.png",
    newsSubtitle: "Tuko.co.ke",
    newsSubtitleTime: "3d",
    mainNews: "Kenyan Prince flaunts Millions of Cash in his Mansion, Says Forex Trading is King",
    textColor: "#fff",
    padding: { padding: "20px" },
    subtitlePadding: { padding: "10px 0" },
  },
];

const NewsCollection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<AliceCarousel>(null);

  const onDotClick = useCallback((index: number) => {
    if (carouselRef.current) {
      carouselRef.current.slideTo(index);
    }
  }, []);


  const CarouselCustomDots = ({ itemsCount, activeIndex, onDotClick }) => {
    return (
      <CarouselCustomDotsContainer
        sx={{ display: itemsCount === 1 ? "none" : "" }}
      >
        {Array.from({ length: itemsCount }).map((_, index) => (
          <Box
            className="carousel_customDots__button"
            onClick={() => onDotClick(index)}
            key={index}
          >
            <Box
              className={
                activeIndex === index
                  ? "carousel_customDots"
                  : "carousel_customDots active"
              }
            />
          </Box>
        ))}
      </CarouselCustomDotsContainer>
    );
  };

  return (
    <WorkOnlineContainer>
      <WorkOnlineWrapper>
        <CarouselContainer
          sx={{
            width: "100%",
            margin: 0,
            padding: 0,
            display: "flex",
            flexDirection: "column",
            borderRadius: "20px",
          }}
        >
          <AliceCarousel
            items={newsData.map((item, index) => (
              <CarouselItem key={index} sx={{width:"100%"}}>
                <NewsCard
                  backgroundImage={item.backgroundImage}
                  newsSubtitle={item.newsSubtitle}
                  newsSubtitleTime={item.newsSubtitleTime}
                  mainNews={item.mainNews}
                  textColor={item.textColor}
                  padding={item.padding}
                  subtitlePadding={item.subtitlePadding}
                />
              </CarouselItem>
            ))}
            responsive={{
              0: { items: 1 },
              300: { items: 1 },
              375: { items: 1 },
              400: { items: 1 },
            }}
            disableDotsControls
            infinite
            autoPlay
            autoPlayInterval={3000}
            disableButtonsControls
            mouseTracking
            onSlideChanged={(event) => {
              const correctIndex = event.item % newsData.length;
              setActiveIndex(correctIndex);
            }}
            ref={carouselRef}
          />
          <CarouselCustomDots
            itemsCount={newsData.length}
            onDotClick={onDotClick}
            activeIndex={activeIndex}
          />
        </CarouselContainer>
      </WorkOnlineWrapper>
    </WorkOnlineContainer>
  );
};

export default NewsCollection;
