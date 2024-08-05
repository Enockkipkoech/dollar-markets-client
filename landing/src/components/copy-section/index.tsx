/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect, useCallback, useRef } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import Image from "next/image";
import {
  CopyContent,
  CopySectionContainer,
  CopySectionWrapper,
  CopyTitle,
  CopyNumber,
  CopyLabel,
  CopyWrapper,
  CopyBtn,
  CopyTitle2,
  Copydot,
  CopyCard,
  CopyGrid,
  CopyGrid1,
  CopyGrid2,
  InviteBtn,
  InviteCard,
  CarouselCustomDotsContainer,
  CarouselItem,
  InviteGrid1,
} from "./styles";
import { Box } from "@mui/material";

// const copyCardData = [
//   {
//     title: "What is Copy Trading?",
//     description:
//       "Copy trading lets you Mirror experienced traders' moves automatically.",
//     image: "/down.svg",
//     imageAlt: "Copy Icon",
//     imageWidth: 57,
//     imageHeight: 70,
//   },
//   {
//     title: "What Do You Need to Copy Trade?",
//     description:
//       "Create account, choose compatible trader, let Dollarapp automate your investments.",
//     image: "/down.svg",
//     imageAlt: "Copy Icon",
//     imageWidth: 57,
//     imageHeight: 70,
//   },
//   {
//     title: "Why Copy Trade with Dollarapp?",
//     description:
//       "Dollarapp gives you Expert traders,time-saving strategies with higher return potential. ",
//     image: "/down.svg",
//     imageAlt: "Copy Icon",
//     imageWidth: 57,
//     imageHeight: 70,
//   },
//   // Add more items if necessary
// ];

const CopySection = () => {
  // const [count1, setCount1] = useState(0);
  // const [count2, setCount2] = useState(0);
  // const [count3, setCount3] = useState(0);
  // const [activeIndex, setActiveIndex] = useState(0);
  // const carouselRef = useRef<AliceCarousel>(null);

  // const [copyDotIndex, setCopyDotIndex] = useState(0);
  // const copyDotTexts = [
  //   "Copy the experts with Dollarapp",
  //   "Follow the Dollarapp experts",
  //   "Invest smarter with Dollarapp",
  //   "Expert trades, effortless gains",
  //   "Mimic the masters",
  //   "Join Dollarapp today",
  //   "Emulate top investors.",
  //   "Connect with trading pros",
  // ];

  // useEffect(() => {
  //   const interval1 = setInterval(() => {
  //     setCount1((prevCount) => (prevCount >= 10 ? 10 : prevCount + 1));
  //   }, 100);

  //   const interval2 = setInterval(() => {
  //     setCount2((prevCount) => (prevCount >= 300 ? 300 : prevCount + 10));
  //   }, 50);

  //   const interval3 = setInterval(() => {
  //     setCount3((prevCount) =>
  //       prevCount >= 20000000 ? 20000000 : prevCount + 500000
  //     );
  //   }, 50);

  //   const copyDotInterval = setInterval(() => {
  //     setCopyDotIndex((prevIndex) => (prevIndex + 1) % copyDotTexts.length);
  //   }, 5000);

  //   return () => {
  //     clearInterval(interval1);
  //     clearInterval(interval2);
  //     clearInterval(interval3);
  //     clearInterval(copyDotInterval);
  //   };
  // }, []);

  // const onDotClick = useCallback((index) => {
  //   if (carouselRef.current) {
  //     carouselRef.current.slideTo(index);
  //   }
  // }, []);

  // const CarouselCustomDots = ({ itemsCount, activeIndex, onDotClick }) => {
  //   return (
  //     <CarouselCustomDotsContainer
  //       sx={{ display: itemsCount === 1 ? "none" : "" }}
  //     >
  //       {Array.from({ length: itemsCount }).map((_, index) => (
  //         <Box
  //           className="carousel_customDots__button"
  //           onClick={() => onDotClick(index)}
  //           key={index}
  //         >
  //           <Box
  //             className={
  //               activeIndex === index
  //                 ? "carousel_customDots active"
  //                 : "carousel_customDots"
  //             }
  //           />
  //         </Box>
  //       ))}
  //     </CarouselCustomDotsContainer>
  //   );
  // };

  return (
    <CopySectionContainer>
      <CopySectionWrapper>
        {/* <CopyTitle2>
          <CopyTitle>
            Trade With <span>Experts</span>
          </CopyTitle>
          <Copydot>{copyDotTexts[copyDotIndex]}</Copydot>
        </CopyTitle2>
        <CopyWrapper>
          <CopyContent>
            <CopyNumber>{count1}+</CopyNumber>
            <CopyNumber>{count2}+</CopyNumber>
            <CopyNumber>
              {count3 >= 20000000
                ? "$20M+"
                : `$${(count3 / 1000000).toFixed(1)}M+`}
            </CopyNumber>
          </CopyContent>
          <CopyContent>
            <CopyLabel>Experts</CopyLabel>
            <CopyLabel>Followers</CopyLabel>
            <CopyLabel>Monthly trading volume</CopyLabel>
          </CopyContent>
        </CopyWrapper>
        <AliceCarousel
          items={copyCardData.map((card, index) => (
            <CarouselItem key={index}>
              <CopyCard>
                <CopyGrid>
                  <CopyGrid1>
                    <h1>{card.title}</h1>
                    <span>{card.description}</span>
                  </CopyGrid1>
                  <CopyGrid2>
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      width={card.imageWidth}
                      height={card.imageHeight}
                    />
                  </CopyGrid2>
                </CopyGrid>
                <CarouselCustomDots
                  itemsCount={copyCardData.length}
                  onDotClick={onDotClick}
                  activeIndex={activeIndex}
                />
              </CopyCard>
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
            const correctIndex = event.item % copyCardData.length;
            setActiveIndex(correctIndex);
          }}
          ref={carouselRef}
        /> */}
        <img src="/lady.svg" alt="Copy Image" />
        {/* <InviteCard>
          <CopyGrid>
            <InviteGrid1>
              <h1>Invite your friends</h1>
              <span>
                Get 10% in sign up bonuses when your referrals start copy
                trading.
              </span>
              <InviteBtn>Invite</InviteBtn>
            </InviteGrid1>
            <CopyGrid2>
              <Image src="/gift.svg" alt="Copy Icon" width={59} height={57} />
            </CopyGrid2>
          </CopyGrid>
        </InviteCard> */}
      </CopySectionWrapper>
      {/* <CopyBtn href="https://app.dollarapp.me/copytrading/proTraders/?action=login">
        Start Copy Trading
      </CopyBtn> */}
    </CopySectionContainer>
  );
};

export default CopySection;
