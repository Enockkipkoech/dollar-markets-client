import React, { useCallback, useRef, useState } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import Link from "next/link";
import {
  TCard,
  TContainer,
  TImage,
  TWrapper,
  Tcontent,
  Tgrid,
  Tnumber,
  Tsub,
  Ttitle,
  CarouselCustomDotsContainer,
  CarouselItem,
} from "./styles";
import Image from "next/image";
import { Box } from "@mui/material";

const testimonyData = [
  {
    image: "/hair1.svg",
    title: "Malombe",
    subtitle:
      "I've seen a lot of copy trading apps but DA is one of the best. With its user friendly interface, stands out for traders of all levels.",
    rating: "5.0",
    link: "https://x.com/dollarapp260",
  },
  {
    image: "/hair2.svg",
    title: "Shani",
    subtitle:
      "Various opportunities to make money to suit the Gen Z, with learn and earn, keeping you posted with the latest trends.",
    rating: "5.0",
    link: "https://x.com/dollarapp260",
  },
  {
    image: "/hair3.svg",
    title: "Sipoi",
    subtitle:
      "Used DA for a while now and it exceeds my expectations. The 24/7 customer support is responsive and helpful, ensuring any issues are resolved quickly. Overall it provides a secure and efficient platform for saving and trading.",
    rating: "5.0",
    link: "https://x.com/dollarapp260",
  },
];

const TestimonySection = () => {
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

  return (
    <TContainer>
      <AliceCarousel
        items={testimonyData.map((testimony, index) => (
          <CarouselItem key={index}>
            <Link href={testimony.link} target="_blank" rel="noopener noreferrer">
                <TCard>
                  <TWrapper>
                    <TImage>
                      <Image
                        src={testimony.image}
                        alt="testimony"
                        width={134}
                        height={99.2}
                      />
                    </TImage>
                    <Ttitle>{testimony.title}</Ttitle>
                    <Tsub>{testimony.subtitle}</Tsub>
                    <Tgrid>
                      <Tnumber>
                        <h1>{testimony.rating}</h1>
                        <h2> /5.0 rating</h2>
                      </Tnumber>
                      <Tcontent>
                        <Image
                          src="/stars.svg"
                          alt="testimony"
                          width={69.68}
                          height={13.94}
                        />
                      </Tcontent>
                    </Tgrid>
                  </TWrapper>
                </TCard>
            </Link>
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
          const correctIndex = event.item % testimonyData.length;
          setActiveIndex(correctIndex);
        }}
        ref={carouselRef}
      />
      <CarouselCustomDots
        itemsCount={testimonyData.length}
        onDotClick={onDotClick}
        activeIndex={activeIndex}
      />
    </TContainer>
  );
};

export default TestimonySection;
