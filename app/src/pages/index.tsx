// import React, { useCallback, useRef, useState, useEffect } from "react";
// import DefaultLayout from "@/components/layouts";
// import {
//   CarouselContainer,
//   CarouselCustomDotsContainer,
//   CarouselItem,
//   PWAContainer,
// } from "@/styles/pwaHome.styles";
// import { FlexRowItems } from "@/styles/account-styles";
// import AliceCarousel from "react-alice-carousel";
// import "react-alice-carousel/lib/alice-carousel.css";
// import { Box } from "@mui/material";
// import PWAPage from "@/components/pwaHome";
// import RatesCardComponent from "@/components/rates-converter";
// import AuthCard from "@/components/AuthCard";
// import { useRouter } from "next/router";

// interface dataProps {
//   imgSrc: string;
//   description: string;
//   userProfileicon?: string;
//   userName?: string;
//   lastSeen?: string;
// }
// const data: dataProps[] = [
//   {
//     imgSrc: "/Hbg.svg",
//     description: "Secure your Funds and watch them grow",
//   },
//   {
//     imgSrc: "/glasses.svg",
//     description: "Invest like a pro",
//   },
//   {
//     imgSrc: "/smile.svg",
//     description: "University Student Makes $470 in 1 day Copy Trading",
//   },
// ];

// const PWAHome = () => {
//   const [infinite, setInfinite] = useState(false);
//   const [responsive] = useState({
//     0: { items: 1 },
//     599: { items: 1 },
//   });
//   const carouselRef: any = useRef();
//   const [activeIndex, setActiveIndex] = useState(0);

//   const onDotClick = useCallback((index: number) => {
//     carouselRef.current.slideTo(index); // Function to change slide
//   }, []);

//   const CarouselCustomDots = ({ itemsCount, activeIndex, onDotClick }) => {
//     return (
//       <CarouselCustomDotsContainer
//         sx={{ display: itemsCount === 1 ? "none" : "" }}
//       >
//         {Array.from({ length: itemsCount }).map((_, index) => (
//           <Box
//             className="carousel_customDots__button"
//             onClick={() => onDotClick(index)}
//             key={index}
//           >
//             <Box
//               className={
//                 activeIndex === index
//                   ? "carousel_customDots"
//                   : "carousel_customDots active"
//               }
//             />
//           </Box>
//         ))}
//       </CarouselCustomDotsContainer>
//     );
//   };

//   return (
//     <DefaultLayout>
//       <AuthCard title="Dollar super app" />
//       <RatesCardComponent />
//       <CarouselContainer>
//         <AliceCarousel
//           items={data.map((item, index) => (
//             <CarouselItem backgroundImage={item.imgSrc} key={index}>
//               <Box className="carouselContent">
//                 <h1>{item.description}</h1>
//                 <FlexRowItems className="user-details">
//                   <Box className="profileIcon">
//                     <img src={item.userProfileicon} />
//                   </Box>
//                   <span className="name">{item.userName}</span>
//                   <div className="dot" />
//                   <span className="lastSeen">{item.lastSeen}</span>
//                 </FlexRowItems>
//               </Box>
//             </CarouselItem>
//           ))}
//           responsive={responsive}
//           disableDotsControls={true}
//           infinite={true}
//           autoPlay={true}
//           autoPlayInterval={3000}
//           disableButtonsControls={true}
//           autoPlayControls={false}
//           swipeDelta={50}
//           touchTracking={true}
//           mouseTracking={true}
//           autoPlayStrategy={"default"}
//           ref={carouselRef}
//           onSlideChanged={(event) => {
//             const correctIndex = event.item % data.length;
//             setActiveIndex(correctIndex);
//           }}
//           onResized={() => setInfinite(false)}
//         />
//         <CarouselCustomDots
//           itemsCount={data.length}
//           onDotClick={onDotClick}
//           activeIndex={activeIndex}
//         />
//       </CarouselContainer>
//       <PWAPage />
//     </DefaultLayout>
//   );
// };

// export default PWAHome;

import React, { useEffect } from "react";
import Homepage from "./screen2/Homepage";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { useRouter } from "next/router";
import { getUserCurrentIpInfo } from "@/utils/ip-info";

const PWAHome = () => {
  const router = useRouter();
  useEffect(() => {
    getUserCurrentIpInfo()
      .then((data) => {
        console.log("User IP Info: ", data);
      })
      .catch((error) => {
        console.error("Error getting user IP info: ", error);
      });
  }, [router]);

  return (
    <AuthRequireWrapper>
      <div>
        <Homepage />
      </div>
    </AuthRequireWrapper>
  );
};

export default PWAHome;
