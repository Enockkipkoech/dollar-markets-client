import {
  CarouselContainer,
  CarouselCustomDotsContainer,
  CarouselItem,
} from "@/styles/pwaHome.styles";
import "react-alice-carousel/lib/alice-carousel.css";

import { Box } from "@mui/material";
import React, { useCallback, useRef, useState } from "react";
import AliceCarousel from "react-alice-carousel";
import { BlueButton } from "@/styles/Buttons";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import Link from "next/link";



const CarouselData = [
  {
    header: "Copy Trading",
    description: "Copy successful traders and watch your portfolio grow with Dollarapp.",
    image: "/homepage2/CopyTrading.svg",
    link: "/copy-trading",
  },
  {
    header: "Learn, Earn",
    description: "Empower yourself with financial knowledge and tools through DollarApp.",
    image: "/homepage2/LearnEarn.svg",
    link: "/learn-earn",
  },
  {
    header: "Grow Wealth",
    description: "Grow your wealth effortlessly with Dollarapp, your finance companion.",
    image: "/homepage2/GrowWealth.svg",
    link: "/grow-wealth",
  },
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
    <CarouselContainer sx={{ mt: "30px", mb: "10px" }}>
    <AliceCarousel
      items={CarouselData.map((item, index) => (
        <CarouselItem
          backgroundImage="/homepage2/CardBgImage.svg"
          key={index}
          sx={{ width: "100%", height: "130px" }}
        >
          <FlexRowItems
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px",
            }}
          >
            <FlexColumnItems
              sx={{
                width: "50%",
                header: {
                  fontFamily: "DM Sans",
                  weight: "700",
                  color: "#D6FC3E",
                  fontSize: "18px",
                marginRight: "auto",
                },
                p: {
                  fontFamily: "DM Sans",
                  weight: "400",
                  color: "#FFF",
                  fontSize: "12px",
                  width: "100%",
                },
              }}
            >
              <header>{item.header}</header>
              <p>{item.description}</p>
              <Link href={item.link} passHref>
                  <BlueButton
                    sx={{
                      height: "31px !important",
                      minWidth: "90px !important",
                      width: "90px !important",
                      mr: "150px",
                      borderRadius: "3px",
                      fontSize: "12px",
                      fontWeight: "500",
                      alignItems: "flex-start",
                    }}
                  >
                    Start Now
                  </BlueButton>
                </Link>
            </FlexColumnItems>
            <img src={item.image} alt={item.header} />
          </FlexRowItems>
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
        const correctIndex = event.item % CarouselData.length;
        setActiveIndex(correctIndex);
      }}
      onResized={() => setInfinite(false)}
    />
    <CarouselCustomDots
      itemsCount={CarouselData.length}
      onDotClick={onDotClick}
      activeIndex={activeIndex}
    />
  </CarouselContainer>
  );
};

export default Carousel;
