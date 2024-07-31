import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import { BlueButton } from "@/styles/Buttons";
import {
  CarouselContainer,
  CarouselCustomDotsContainer,
  CarouselItem,
} from "@/styles/pwaHome.styles";
import { Box, Typography } from "@mui/material";
import React, { useCallback, useEffect, useRef, useState } from "react";
import AliceCarousel from "react-alice-carousel";
import CarouselCustomDots from "../screen2/CarouselCustomDots";

const TopContent = () => {
  const [isTapped, setIsTapped] = useState(false);

  const handleTapToView = () => {
    setIsTapped((prev) => !prev);
  };

  const [infinite, setInfinite] = useState(false);
  const [responsive] = useState({
    0: { items: 1 },
    599: { items: 1 },
  });
  const carouselRef: any = useRef();
  const [activeIndex, setActiveIndex] = useState(0);

  const onDotClick = useCallback((index: number) => {
    carouselRef.current.slideTo(index);
  }, []);

  const CarouselData = [
    {
      header: "What is Copy Trading?",
      description: "Copy Trading is... successful grow with Dollar app.",
      image: "/homepage2/CopyTrading.svg",
    },
  ];

  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
        }}
      >
        <Box>
          <CarouselContainer sx={{ mt: "0px", mb: "10px" }}>
            <AliceCarousel
              items={CarouselData.map((item, index) => (
                <CarouselItem
                  key={index}
                  sx={{ width: "100%", height: "190px" }}
                >
                  <FlexRowItems
                    sx={{
                      display: "flex",
                      gap: "3rem",
                      alignItems: "center",
                      padding: "30px",
                    }}
                  >
                    <FlexColumnItems
                      sx={{
                        width: "60%",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        header: {
                          fontFamily: "DM Sans",
                          fontWeight: "700",
                          color: "#D6FC3E",
                          fontSize: "20px",
                        },
                        p: {
                          fontFamily: "DM Sans",
                          fontWeight: "400",
                          color: "#FFF",
                          fontSize: "14px",
                        },
                      }}
                    >
                      <header>{item.header}</header>
                      <p>{item.description}</p>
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
        </Box>
        <Box>
          <FlexRowItems
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px",
              // height: "166px",
              // marginY: "30px",
              borderRadius: "8px",
              marginBottom: "1rem",
            }}
          >
            <FlexColumnItems
              sx={{
                header: {
                  fontFamily: "DM Sans",
                  weight: "700",
                  color: "#FFF",
                  fontSize: "18px",
                },
              }}
            >
              <Box
                sx={{
                  fontWeight: 700,
                  fontSize: "18px",
                }}
              >
                Follow Top Traders,{" "}
                <span
                  style={{
                    color: "#D6FC3E",
                  }}
                >
                  Copy&nbsp;
                </span>
                them & get{" "}
                <span
                  style={{
                    color: "#D6FC3E",
                  }}
                >
                  Profitable
                </span>
              </Box>
              <BlueButton
                sx={{
                  height: "31px !important",
                  width: "80px",
                  ml: "0",
                  borderRadius: "5px",
                  fontSize: "12px",
                  fontWeight: 400,
                  fontFamily: "DM Sans",
                  color: "#131316",
                }}
              >
                Start Now
              </BlueButton>
            </FlexColumnItems>
            <img src="/Trader.svg" alt="" />
          </FlexRowItems>
        </Box>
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
              Watch The Tutorial Below on How To Copy Trade on Dollars App
            </Typography>
            <Box
              sx={{
                position: "relative",
                paddingTop: "56.25%",
                height: 0,
                overflow: "hidden",
                backgroundColor: "#000",
                borderRadius: 2,
                marginTop: 4,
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
    </Box>
  );
};

export default TopContent;
