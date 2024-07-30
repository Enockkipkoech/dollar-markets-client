import {
  CarouselContainer,
  CarouselCustomDotsContainer,
  CarouselItem,
} from "@/styles/pwaHome.styles";
import "react-alice-carousel/lib/alice-carousel.css";

import { Box } from "@mui/material";
import React, { useCallback, useRef, useState } from "react";
import AliceCarousel from "react-alice-carousel";

const data = [
  {
    description: `Make money, your way. 
  Flexible opportunities at your fingertips`,
  },
  // {
  //   description: `Make money, your way. 
  // Flexible opportunities at your fingertips`,
  // },
];
const Carousel = () => {
  const [infinite, setInfinite] = useState(false);
  const [responsive] = useState({
    0: { items: 1 },
    599: { items: 1 },
  });
  const carouselRef: any = useRef();
  const [activeIndex, setActiveIndex] = useState(0);
  const onDotClick = useCallback((index: number) => {
    carouselRef.current.slideTo(index); // Function to change slide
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
    <CarouselContainer sx={{ mt: "1px", mb: "20px" }}>
      <AliceCarousel
        items={data.map((item, index) => (
          <CarouselItem
            backgroundImage="/homepage2/CardBgImage.svg"
            key={index}
            sx={{
              width: "100%",
            }}
          >
            {/* <Box className="carouselContent"> */}
            <h1>{item.description}</h1>
            {/* </Box> */}
          </CarouselItem>
        ))}
        responsive={responsive}
        disableDotsControls={true}
        infinite={true}
        autoPlay={true}
        autoPlayInterval={3000}
        disableButtonsControls={true}
        autoPlayControls={false}
        swipeDelta={50}
        touchTracking={true}
        mouseTracking={true}
        autoPlayStrategy={"default"}
        ref={carouselRef}
        onSlideChanged={(event) => {
          const correctIndex = event.item % data.length;
          setActiveIndex(correctIndex);
        }}
        onResized={() => setInfinite(false)}
      />
      <CarouselCustomDots
        itemsCount={data.length}
        onDotClick={onDotClick}
        activeIndex={activeIndex}
      />
    </CarouselContainer>
  );
};

export default Carousel;
