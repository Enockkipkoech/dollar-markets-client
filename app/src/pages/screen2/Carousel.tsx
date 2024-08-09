import React, { useCallback, useRef, useState } from "react";
import {
  CardData,
  FollowBtn,
  IconWrapper,
  ImageWrapper,
  JoinGrid,
  JoinGrid1,
  JoinGrid2,
  JoinTitle,
  MainNews,
  NewsHeader,
  NewsSocials,
  NewsSubtitle,
  NewsUpdate,
  StartBtn,
  WorkOnlineBox,
  WorkOnlineCard,
  WorkOnlineCards,
  WorkOnlineContainer,
  WorkOnlineSort,
  WorkOnlineTitle,
  WorkOnlineWrapper,
  CarouselContainer
} from "@/styles/workOnline/liveNews-styles";
import Image from "next/image";
import { Box, Menu, MenuItem, Typography, styled } from "@mui/material";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import {
  CarouselCustomDotsContainer,
  CarouselItem
} from "@/styles/pwaHome.styles";

const joinCardData = [
  {
    title: "Not another complex crypto exchange! A DIY Money Earning App",
    imageSource: "/coins.svg",
    imageAlt: "coins icon",
    imageHeight: 86,
    imageWidth: 69
  },
  {
    title: "Multiple Money Making Options to choose from, with less Volatility",
    imageSource: "/coins.svg",
    imageAlt: "coins icon",
    imageHeight: 86,
    imageWidth: 69
  },
  {
    title: "You’re in Control: Access your funds at any Stage",
    imageSource: "/coins.svg",
    imageAlt: "coins icon",
    imageHeight: 86,
    imageWidth: 69
  },
  {
    title: "Lean on the Go: Skill Up, Earn Up",
    imageSource: "/coins.svg",
    imageAlt: "coins icon",
    imageHeight: 86,
    imageWidth: 69
  }
];

const data = [
  {
    icon: "/homepage2/copy.svg",
    title: "Copy Trading",
    content:
      "Experience instant peer to peer trading Join Dollars App today to earn dollars effortlessly! Unlock endless opportunities, cash rewards, and financial freedom. Start now"
  },
  {
    icon: "/homepage2/copy.svg",
    title: "Copy Trading",
    content:
      "Experience instant peer to peer trading Join Dollars App today to earn dollars effortlessly! Unlock endless opportunities, cash rewards, and financial freedom. Start now"
  },
  {
    icon: "/homepage2/copy.svg",
    title: "Copy Trading",
    content:
      "Experience instant peer to peer trading Join Dollars App today to earn dollars effortlessly! Unlock endless opportunities, cash rewards, and financial freedom. Start now"
  },
  {
    icon: "/homepage2/copy.svg",
    title: "Copy Trading",
    content:
      "Experience instant peer to peer trading Join Dollars App today to earn dollars effortlessly! Unlock endless opportunities, cash rewards, and financial freedom. Start now"
  }
];
const SortByContainer = styled(Box)(({}) => ({
  display: "flex",
  alignItems: "center",
  cursor: "pointer"
}));

const Carousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<AliceCarousel>(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedOption, setSelectedOption] = useState("Latest");

  const onDotClick = useCallback((index: number) => {
    if (carouselRef.current) {
      carouselRef.current.slideTo(index);
    }
  }, []);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (option) => {
    setSelectedOption(option);
    setAnchorEl(null);
  };

  const sortOptions = ["Latest", "Trending", "Author", "Topic"];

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
            marginTop: "30px",
          }}
        >
          <AliceCarousel
            items={data.map((item, index) => (
              <CarouselCard key={index}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%"
                  }}
                >
                  <img src={item.icon} alt="icon" />
                </Box>
                <span className="title">{item.title}</span>
                <span className="content">{item.content}</span>

                <span className="learn-more">
                  Learn More
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6 3L11 8L6 13"
                      stroke="#D6FC3E"
                      stroke-width="1.5"
                    />
                  </svg>
                </span>
              </CarouselCard>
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
              const correctIndex = event.item % joinCardData.length;
              setActiveIndex(correctIndex);
            }}
            ref={carouselRef}
          />
         <CarouselCustomDots
            itemsCount={joinCardData.length}
            onDotClick={onDotClick}
            activeIndex={activeIndex}
          />
        </CarouselContainer>
      
      </WorkOnlineWrapper>
    </WorkOnlineContainer>
  );
};

export default Carousel;

const CarouselCard = styled(Box)(({}) => ({
  display: "flex",
  flexDirection: "column",
  padding: "45px 24px",
  gap: "5px",
  borderRadius: "10px",
  width: "100%",
  height: "100%",
  alignItems: "flex-start",
  justifyContent: "flex-start",
  textAlign: "start",
  backgroundColor: "#1A1C22",
  fontFamily:"DM Sans",
  "& img": {
    width: "87px",
    height: "103px"
  },
  ".title": {
    color: "#FFFFFF",
    fontSize: "18.59px",
    fontWeight: "bold",
    marginTop: "30px"
  },
  ".content": {
    color: "#BCB0C7",
    fontSize: "14px",
    fontWeight: 400,
    marginTop: "10px"
  },
  ".learn-more": {
    color: "#D6FC3E",
    fontSize: "17.25px",
    fontWeight: 600,
    display: "flex",
    gap: "5px",
    alignItems: "center",
    marginTop: "20px",
    justifyContent: "center",
  }
}));
