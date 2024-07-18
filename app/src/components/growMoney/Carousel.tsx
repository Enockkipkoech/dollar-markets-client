import {
  CarouselContainer,
  CarouselCustomDotsContainer,
  CarouselItem
} from "@/styles/pwaHome.styles";
import {
  WorkOnlineContainer,
  WorkOnlineWrapper
} from "@/styles/workOnline/liveNews-styles";
import { Box } from "@mui/material";
import React, { useCallback, useRef, useState } from "react";
import AliceCarousel from "react-alice-carousel";

const data = [
  {
    description: `Make money, your way. 
  Flexible opportunities at your fingertips`
  },
  {
    description: `Make money, your way. 
  Flexible opportunities at your fingertips`
  }
];
const Carousel = () => {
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
        <CarouselContainer sx={{ mt: "20px" }}>
          <AliceCarousel
            items={data.map((item, index) => (
              <CarouselItem
                key={index}
                sx={{
                  width: "auto",
                  height: "190px",
                  padding: "30px"
                }}
              >
                <h1>{item.description}</h1>
              </CarouselItem>
            ))}
            responsive={{
              0: { items: 1 },
              300: { items: 1 },
              375: { items: 1 },
              400: { items: 1 }
            }}
            disableDotsControls
            infinite
            autoPlay
            autoPlayInterval={3000}
            disableButtonsControls
            mouseTracking
            onSlideChanged={(event) => {
              const correctIndex = event.item % data.length;
              setActiveIndex(correctIndex);
            }}
            ref={carouselRef}
          />
          <CarouselCustomDots
            itemsCount={data.length}
            onDotClick={onDotClick}
            activeIndex={activeIndex}
          />
        </CarouselContainer>
      </WorkOnlineWrapper>
    </WorkOnlineContainer>
  );
};

export default Carousel;
