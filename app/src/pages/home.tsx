import React, { useState } from "react";
import DefaultLayout from "@/components/layouts";
import {
  CarouselContainer,
  CarouselItem,
  PWAContainer,
  RatesCard,
  RatesCardContainer,
} from "@/styles/pwaHome.styles";
import { FlexRowItems } from "@/styles/account-styles";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { Box } from "@mui/material";
import PWAPage from "@/components/pwaHome";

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
    description: "I am a description",
    userProfileicon: "/profileIcon.png",
    userName: "Roy Mavitu",
    lastSeen: "5m ago",
  },
  {
    imgSrc: "/carouselCoverImg.png",
    description: "I am a description",
    userProfileicon: "/carouselCoverImg.png",
    userName: "Will Doe",
    lastSeen: "25m ago",
  },
];

const CarouselDot = () => {
  return <Box className="dot" />;
};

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
  return (
    <DefaultLayout>
      <PWAContainer>
        <RatesCardContainer>
          <RatesCard>
            <h1>Today’s Dollar Rates</h1>
            <FlexRowItems
              sx={{
                justifyContent: "space-between",
                mt: "15px",
                width: "100%",
              }}
            >
              <Box className="graph">
                <img src="/ratesGraph.svg" />
              </Box>
              <h2>
                <span>KES</span>132.34
              </h2>
              <Box className="arrowUPDown">
                <img src="/arrowUpDown.svg" />
              </Box>
            </FlexRowItems>
            <Box className="rates-token-switcher"></Box>
          </RatesCard>
          <RatesCard>
            <h1>Today’s Crypto Rates</h1>
            <FlexRowItems
              sx={{
                justifyContent: "space-between",
                mt: "15px",
                width: "100%",
              }}
            >
              <Box className="graph">
                <img src="/ratesGraph.svg" />
              </Box>
              <h2>
                <span>KES</span>132.34
              </h2>
              <Box className="arrowUPDown">
                <img src="/arrowUpDown.svg" />
              </Box>
            </FlexRowItems>
            <Box className="rates-token-switcher"></Box>
          </RatesCard>
        </RatesCardContainer>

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
            infinite={infinite}
            autoPlay={true}
            autoPlayInterval={3000}
            disableButtonsControls={true}
            autoPlayControls={false}
            swipeDelta={50}
            touchTracking={true}
            mouseTracking={true}
            autoPlayStrategy={"default"}
            // ref={carouselRef}
            onSlideChanged={() => setInfinite(true)}
            onResized={() => setInfinite(false)}
          />
        </CarouselContainer>
        <PWAPage />
      </PWAContainer>
    </DefaultLayout>
  );
};

export default PWAHome;
