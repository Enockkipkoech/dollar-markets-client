import { FlexRowItems } from "@/styles/account-styles";
import {
  CarouselContainer,
  CarouselCustomDotsContainer,
  CarouselItem,
} from "@/styles/pwaHome.styles";
import { Box } from "@mui/material";
import React, { useCallback, useRef, useState } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { CiHeart } from "react-icons/ci";
import { LuMessageCircle } from "react-icons/lu";
import { CiShare2 } from "react-icons/ci";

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

const FeedCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<AliceCarousel>(null);

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(23);
  const [showMessageInput, setShowMessageInput] = useState(false);

  const handleLikeClick = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleMessageClick = () => {
    setShowMessageInput(!showMessageInput);
  };

  const handleShareClick = () => {
    // Placeholder for share functionality
    alert("Share functionality to be implemented");
  };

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
    <Box sx={{ width: "100%", margin: 0, padding: 0 }}>
      <CarouselContainer sx={{ width: "100%", margin: 0, padding: 0 }}>
        <AliceCarousel
          items={data.map((item, index) => (
            <CarouselItem
              backgroundImage={item.imgSrc}
              key={index}
              sx={{
                // minWidth: "375px",
                width: "auto",
                height: "190px",
              }}
            >
              <Box className="carouselContent" sx={{ width: "100%" }}>
                <h1>{item.description}</h1>
                <FlexRowItems className="user-details">
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <Box className="profileIcon">
                      <img src={item.userProfileicon} />
                    </Box>
                    <span className="name">{item.userName}</span>
                    <div className="dot" />
                    <span className="lastSeen">{item.lastSeen}</span>
                  </Box>
                  <Box sx={{ paddingLeft: "2rem" }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "5px",
                        fontFamily: "Montserrat",
                        fontSize: "13px",
                      }}
                    >
                      <Box
                        onClick={handleLikeClick}
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          color: liked ? "red" : "white",
                          cursor: "pointer",
                        }}
                      >
                        <CiHeart />{" "}
                        <span
                          style={{
                            color: "white",
                            fontSize: "10px",
                            paddingLeft: "2px",
                          }}
                        >
                          {likeCount}
                        </span>
                      </Box>
                      <Box
                        onClick={handleMessageClick}
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          cursor: "pointer",
                          color: "white",
                        }}
                      >
                        <LuMessageCircle />{" "}
                        <span
                          style={{
                            color: "white",
                            fontSize: "10px",
                            paddingLeft: "2px",
                          }}
                        >
                          12
                        </span>
                      </Box>
                      {/* {showMessageInput && (
                        <Box>
                          <textarea placeholder="Write a message..."></textarea>
                        </Box>
                      )} */}
                      <Box
                        onClick={handleShareClick}
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          cursor: "pointer",
                          color: "white",
                        }}
                      >
                        <CiShare2 />{" "}
                        <span
                          style={{
                            color: "white",
                            fontSize: "10px",
                            paddingLeft: "2px",
                          }}
                        >
                          32
                        </span>
                      </Box>
                    </Box>
                  </Box>
                </FlexRowItems>
              </Box>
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
    </Box>
  );
};

export default FeedCarousel;
