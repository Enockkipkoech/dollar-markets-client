import React, { useCallback, useRef, useState } from "react";
import DefaultLayout from "@/components/layouts";
import {
  CarouselContainer,
  CarouselCustomDotsContainer,
  CarouselItem,
  PWAContainer,
} from "@/styles/pwaHome.styles";
import { FlexRowItems } from "@/styles/account-styles";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { Box } from "@mui/material";
import PWAPage from "@/components/pwaHome";
import RatesCardComponent from "@/components/ratesCard";
import AuthCard from "@/components/AuthCard";

interface dataProps {
  imgSrc: string;
  description: string;
  userProfileicon: string;
  userName: string;
  lastSeen: string;
}
const data: dataProps[] = [
  {
    imgSrc: "/carouselCoverImg.png",
    description: "University Student Makes $470 in 1 day Copy Trading",
    userProfileicon: "/carouselCoverImg.png",
    userName: "Roy Mavitu",
    lastSeen: "25m ago",
  },
  {
    imgSrc: "/carouselCoverImg.png",
    description: "University Student Makes $470 in 1 day Copy Trading",
    userProfileicon: "/carouselCoverImg.png",
    userName: "John Doe",
    lastSeen: "20m ago",
  },
  {
    imgSrc: "/carouselCoverImg.png",
    description: "University Student Makes $470 in 1 day Copy Trading",
    userProfileicon: "/carouselCoverImg.png",
    userName: "Will Smith",
    lastSeen: "15m ago",
  },
];

const PWAHome = () => {
  const [infinite, setInfinite] = useState(false);
  const [responsive] = useState({
    0: { items: 1 },
    300: { items: 1 },
    375: { items: 1 },
    400: { items: 1 },
    // 800: { items: 2 },
    // 1000: { items: 3 },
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
    <DefaultLayout>
        <AuthCard title="Dollar super app"/>
        <RatesCardComponent />
        <CarouselContainer>
          <AliceCarousel
            items={data.map((item, index) => (
              <CarouselItem backgroundImage={item.imgSrc} key={index}>
                <Box className="carouselContent">
                  <h1>{item.description}</h1>
                  <FlexRowItems className="user-details">
                    <Box className="profileIcon">
                      <img src={item.userProfileicon} />
                    </Box>
                    <span className="name">{item.userName}</span>
                    <div className="dot" />
                    <span className="lastSeen">{item.lastSeen}</span>
                  </FlexRowItems>
                </Box>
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
        <PWAPage />
    </DefaultLayout>
  );
};

export default PWAHome;
