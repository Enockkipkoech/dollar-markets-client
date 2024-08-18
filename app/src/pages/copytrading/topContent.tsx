import React, { useCallback, useRef, useState } from "react";
import { FlexColumnItems } from "@/styles/account-styles";
import { Box, Typography } from "@mui/material";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import {
  CarouselContainer,
  CarouselCustomDotsContainer,
  CarouselItem,
} from "@/styles/pwaHome.styles";
import CarouselCustomDots from "../screen2/CarouselCustomDots";
import withAuth from "@/wraps/withAuth";

const TopContent = () => {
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

  const CarouselData = [
    {
      header: "What is Copy Trading?",
      description:
        "Copy trading lets you Mirror experienced traders' moves automatically.",
      image: "/homepage2/CopyTrading.svg",
    },
    {
      header: "What Do You Need to Copy Trade?",
      description:
        "Create account, choose compatible trader, let DollarApp automate your investments.",
      image: "/homepage2/CopyTrading.svg",
    },
    {
      header: "Why Copy Trade with DollarsApp?",
      description:
        "Dollarapp gives you Expert traders, time-saving strategies with higher return potential.",
      image: "/homepage2/CopyTrading.svg",
    },
  ];

  return (
    <Box sx={{ width: "100%" }}>
      <CarouselContainer
        sx={{
          width: "100%",
          margin: 0,
          padding: 0,
          display: "flex",
        }}
      >
        <AliceCarousel
          items={CarouselData.map((item, index) => (
            <CarouselItem
              key={index}
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: "2rem",
                alignItems: "center",
                padding: "20px 30px",
                justifyContent: "space-between",
                height: "190px",
                borderRadius: "8px",
                backgroundImage: "url(/NBG.svg)",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <FlexColumnItems
                sx={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  header: {
                    fontFamily: "DM Sans",
                    fontWeight: "700",
                    color: "#D6FC3E",
                    fontSize: "18px",
                  },
                  p: {
                    fontFamily: "Poppins",
                    fontWeight: "400",
                    color: "#FFF",
                    fontSize: "12px",
                  },
                }}
              >
                <header>{item.header}</header>
                <p>{item.description}</p>
              </FlexColumnItems>
              <img src={item.image} alt="Description of image" />
            </CarouselItem>
          ))}
          responsive={{
            0: { items: 1 },
            599: { items: 1 },
          }}
          disableDotsControls
          infinite
          autoPlay
          autoPlayInterval={9000}
          disableButtonsControls
          mouseTracking
          onSlideChanged={(event) => {
            const correctIndex = event.item % CarouselData.length;
            setActiveIndex(correctIndex);
          }}
          ref={carouselRef}
        />
        <CarouselCustomDots
          itemsCount={CarouselData.length}
          onDotClick={onDotClick}
          activeIndex={activeIndex}
        />
      </CarouselContainer>

      <Box>
        <Box
          sx={{
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 2,
            borderRadius: 2,
          }}
        >
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontWeight: 400,
              fontSize: "1rem",
              padding: "10px",
            }}
          >
            Simplify investing with expert-led trading solutions
          </Typography>
          <Box
            sx={{
              position: "relative",
              paddingTop: "56.25%",
              height: 0,
              overflow: "hidden",
              backgroundColor: "#000",
              borderRadius: 2,
              marginTop: 2,
            }}
          >
            <iframe
              src="https://www.youtube.com/embed/9Enl-t3S1kM?start=14"
              title="YouTube video"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default withAuth(TopContent);
