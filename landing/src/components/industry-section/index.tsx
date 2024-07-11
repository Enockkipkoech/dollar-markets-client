import React, { useCallback, useRef, useState } from "react";
import { Box } from "@mui/material";
import { IndustrySectionContainer, IndustryWrapper, IndustryTitle, IndustryCard, CardContent, CardTitle, CardBtn } from "./styles";
import {useRouter} from "next/router";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";

const industryData = [
  {
    title: "Effortless trading with expert guides.",
    link: "https://dollarapp.me/?action=login",
  },
  {
    title: "Direct deals,Better rates,Instant peer to peer trading made easy.",
    link: "https://dollarapp.me/?action=login",
  },
  {
    title: "Unlock your potential with expert led courses.",
    link: "https://dollarapp.me/?action=login",
  },
  {
    title: "Earn on your own terms:Remote jobs and masterclasses.",
    link: "https://dollarapp.me/?action=login",
  },
  {
    title: "Real time FX Data:Trade with confidence",
    link: "https://dollarapp.me/?action=login",
  },
];

const IndustrySection = () => {
    const router = useRouter();
    const [activeIndex, setActiveIndex] = useState(0);
    const carouselRef = useRef<AliceCarousel>(null);

    const onDotClick = useCallback((index: number) => {
      if (carouselRef.current) {
        carouselRef.current.slideTo(index);
      }
    }, []);

    const CarouselCustomDots = ({ itemsCount, activeIndex, onDotClick }) => {
      return (
        <Box
          sx={{ display: itemsCount === 1 ? "none" : "" }}
        >
          {Array.from({ length: itemsCount }).map((_, index) => (
            <Box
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
        </Box>
      );
    };

    return (
        <>
            <IndustrySectionContainer>
                <IndustryWrapper>
                    <IndustryTitle>Access Industry Experts on the Dollar App <br />
                    Earning Starts Here!</IndustryTitle>
                    <AliceCarousel
                      items={industryData.map((data, index) => (
                        <IndustryCard key={index}>
                          <CardContent>
                            <CardTitle>{data.title}</CardTitle>
                            {/* <br /> */}
                            {/* <CardBtn onClick={() => router.push(data.link)} >Start Now</CardBtn> */}
                          </CardContent>
                       </IndustryCard>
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
                        const correctIndex = event.item % industryData.length;
                        setActiveIndex(correctIndex);
                      }}
                      ref={carouselRef}
                    />
                    <CarouselCustomDots
                      itemsCount={industryData.length}
                      onDotClick={onDotClick}
                      activeIndex={activeIndex}
                    />
                </IndustryWrapper>
            </IndustrySectionContainer>
        </>
    );
};

export default IndustrySection;
