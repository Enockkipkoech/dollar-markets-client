import React, { useCallback, useRef, useState } from "react";
import { Box, IconButton } from "@mui/material";
import Image, { StaticImageData } from "next/image";
import KNC from "../../../public/Copy.svg";
import ATOM from "../../../public/P2P.svg";
import APP from "../../../public/Wallet.svg";

import Profile from "../../../public/profil.png";
import {
  CurrencyBox,
  CurrencyCard,
  CurrencyCards,
  CurrencyContainer,
  CurrencyTitle,
  MoneySubTitle,
  MoneyTitle,
  ProfileCard,
  RateTitle,
  RateValue,
} from "@/styles/pwa-styles";
import { CarouselButtons } from "@/styles/pwaHome.styles";
import AliceCarousel from "react-alice-carousel";
import { useRouter } from "next/router";
import TrendingNews from "../workOnline/trendingNews";
import { TrendingBox, TrendingCard } from "@/styles/workOnline/trendingNews-styles";
import NewsCard from "../workOnline/newsCard";
import LiveNews from "../workOnline/liveNews";
import TrendingSingle from "../workOnline/trendingSingle";

interface PWADataType {
  image: StaticImageData;
  title: string;
  content: string;
  path?: string;
}

interface CurrencyDataType {
  image: StaticImageData;
  title: string;
  text: string;
  subTitle: string;
  path?: string;
}

const PWAData: PWADataType[] = [
  {
    image: KNC,
    title: "Copy Trading",
    content: "Invest Like a Pro: Copy expert trades to maximize your returns",
    path: "/copytrading/proTraders",
  },
  {
    image: ATOM,
    title: "iP2P",
    content: "P2P payments you can trust, Make money transfers fun and easy",
    path: "/instant-pay/ip2p",
  },
  {
    image: APP,
    title: "Social App",
    content: "Follow the pros : Learn, connect and Trade with others",
    path: "/copytrading/miniapp",
  },
];

const CurrencyData: CurrencyDataType[] = [
  {
    image: Profile,
    title: "Learn To",
    text: "Earn",
    subTitle: "Learn an income-generating skill from industry experts",
    path: "/feed",
  },
];

const PWAPage: React.FC = () => {
  const router = useRouter();

  const [responsive] = useState({
    0: { items: 1 },
    599: { items: 1 },
  });
  const carouselRef: any = useRef();
  const [activeIndex, setActiveIndex] = useState(0);

  const onDotClick = useCallback((index: number) => {
    carouselRef.current.slideTo(index); // Function to change slide
  }, []);

  return (
    <CurrencyContainer sx={{ mt: "1rem", mb: "1.5rem" }}>
      <CurrencyBox>
        <CurrencyTitle>Grow Money</CurrencyTitle>
        <CurrencyCards> 
          {PWAData.map((data, index) => (
            <CurrencyCard
              key={index}
              onClick={() => router.push(`${data.path}`)}
            >
              <Box
                sx={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                  pb: "5px",
                  img: {
                    borderRadius: "50%",
                    width: "29px",
                    height: "30px",
                  },
                }}
              >
                <Box>
                  <Image
                    src={data.image}
                    height={12}
                    width={10}
                    alt="logo"
                  />
                </Box>
                <RateTitle>{data.title} </RateTitle>
              </Box>
              <RateValue>{data.content}</RateValue>
            </CurrencyCard>
          ))}
        </CurrencyCards>
      </CurrencyBox>
      <CurrencyBox>
        <CurrencyTitle>Make Money </CurrencyTitle>
        <CurrencyCards sx={{ position: "relative" }}>
          <AliceCarousel
            items={CurrencyData.map((data, index) => (
              // <MoneyCard
              //   key={index}
              //   sx={{ border: "1px solid #00000013" }}
              //   onClick={() => router.push(`${data.path}`)}
              // >
              //   <ProfileCard>
              //     <Box
              //       sx={{
              //         borderRadius: "10%",
              //         overflow: "hidden",
              //         width: 100,
              //         height: 100,
              //       }}
              //     >
              //       <Image
              //         src={data.image}
              //         height={100}
              //         width={100}
              //         alt="person"
              //       />
              //     </Box>
              //   </ProfileCard>
              //   <Box
              //     sx={{
              //       display: "flex",
              //       flexDirection: "column",
              //       gap: "10px",
              //       width: "200px",
              //     }}
              //   >
              //     <MoneyTitle>
              //       {data.title}{" "}
              //       <span className="currency-earn">{data.text}</span>:{" "}
              //       <span className="currency-subTitle">{data.subTitle}</span>
              //     </MoneyTitle>
              //     <MoneySubTitle>
              //       Recommend Dollar App to Your friends.
              //     </MoneySubTitle>
              //   </Box>
              // </MoneyCard>
              <TrendingSingle />
            ))}
            responsive={responsive}
            disableDotsControls={true}
            infinite={false}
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
              const correctIndex = event.item % CurrencyData.length;
              setActiveIndex(correctIndex);
            }}
          />
          <CarouselButtons
            sx={{
              bottom: "5px",
              position: "absolute",
              display: CurrencyData.length <= 1 ? "none" : "",
            }}
          >
            {Array.from({ length: CurrencyData.length }).map((_, index) => (
              <div key={index}>
                <IconButton sx={{ padding: "5px" }}>
                  <div
                    className={activeIndex === index ? "dots" : "dots active"}
                    onClick={() => onDotClick(index)}
                  />
                </IconButton>
              </div>
            ))}
          </CarouselButtons>
        </CurrencyCards>
      </CurrencyBox>
    </CurrencyContainer>
  );
};

export default PWAPage;
