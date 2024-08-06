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
  CarouselContainer,
} from "@/styles/workOnline/liveNews-styles";
import Image from "next/image";
import SocialMediaFeed from "../feedCard/socialMediaFeed";
import { Box, Menu, MenuItem, Typography, styled } from "@mui/material";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import {
  CarouselCustomDotsContainer,
  CarouselItem,
} from "@/styles/pwaHome.styles";

const joinCardData = [
  {
    title:
      "Not another complex crypto exchange! A DIY Money Earning App",
    imageSource: "/coins.svg",
    imageAlt: "coins icon",
    imageHeight: 86,
    imageWidth: 69,
  },
  {
    title: "Multiple Money Making Options to choose from, with less Volatility",
    imageSource: "/coins.svg",
    imageAlt: "coins icon",
    imageHeight: 86,
    imageWidth: 69,
  },
  {
    title: "You’re in Control: Access your funds at any Stage",
    imageSource: "/coins.svg",
    imageAlt: "coins icon",
    imageHeight: 86,
    imageWidth: 69,
  },
  {
    title: "Lean on the Go: Skill Up, Earn Up",
    imageSource: "/coins.svg",
    imageAlt: "coins icon",
    imageHeight: 86,
    imageWidth: 69,
  },
];

const SortByContainer = styled(Box)(({ }) => ({
  display: "flex",
  alignItems: "center",
  cursor: "pointer",
}));

const LiveNews = () => {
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
        <WorkOnlineBox>
          {/* <WorkOnlineTitle>Make Money</WorkOnlineTitle> */}
          {/* <WorkOnlineSort>
            <SortByContainer onClick={handleClick}>
              <Image src="/Sort.svg" height={20} width={18} alt="sortIcon" />
              <Typography ml={1}>&#xa0; Sort By: {selectedOption}</Typography>
            </SortByContainer>
          </WorkOnlineSort>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
          >
            {sortOptions.map((option) => (
              <MenuItem key={option} onClick={() => handleClose(option)}>
                {option}
              </MenuItem>
            ))}
          </Menu> */}
        </WorkOnlineBox>

        <CarouselContainer
          sx={{
            width: "100%",
            margin: 0,
            padding: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <AliceCarousel
            items={joinCardData.map((item, index) => (
              <CarouselItem
                backgroundImage="/jbg.png"
                key={index}
                sx={{
                  width: "auto",
                  height: "190px",
                  padding:"15px",                  
                }}
              >
                <JoinGrid>
                  <JoinGrid1>
                    <JoinTitle>{item.title}</JoinTitle>
                    {/* <StartBtn>Start Now</StartBtn> */}
                  </JoinGrid1>
                  <JoinGrid2>
                    <Image
                      src={item.imageSource}
                      height={item.imageHeight}
                      width={item.imageWidth}
                      alt={item.imageAlt}
                    />
                  </JoinGrid2>
                </JoinGrid>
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
        {/* <WorkOnlineCards>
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
                    <NewsSubtitle>
                      Tuko.co.ke
                      <span>&#x0323; 3d</span>
                    </NewsSubtitle>
                  </NewsUpdate>
                  <FollowBtn>Follow +</FollowBtn>
                </NewsHeader>
                <MainNews>
                  20 trustworthy online money making sites in Kenya in 2022
                </MainNews>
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
        </WorkOnlineCards> */}
      </WorkOnlineWrapper>
    </WorkOnlineContainer>
  );
};

export default LiveNews;
