import React, { useCallback, useRef, useState } from "react";
import DefaultLayout from "@/components/layouts";
import {
  Box,
  Button,
  ClickAwayListener,
  IconButton,
  styled,
} from "@mui/material";
import RatesCardComponent from "@/components/rates-converter";
import {
  CarouselContainer,
  CarouselCustomDotsContainer,
  CarouselItem,
} from "@/styles/pwaHome.styles";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import {
  FlexColumnItems,
  FlexRowItems,
  IconContainer,
} from "@/styles/account-styles";
import { BlueButton } from "@/styles/Buttons";
import Homepage2 from "./Homepage2";
import Homepage3 from "./Homepage3";
import Homepage4 from "./Homepage4";
import ExpertGuides from "./ExpertGuides";
import { useRouter } from "next/router";

const HomepageContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  background: "#121317",
  // padding: "20px",
  h1: {
    fontFamily: "DM Sans, sans-serif",
    fontWeight: 700,
    fontSize: "28px",
    color: "#FFF",
    margin: 0,
    lineHeight: 1.5,
    "& .mega-app": {
      color: "#D6FC3E",
    },
    "& .dollar-container": {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    "& .dollar-sign": {
      width: "21px",
      height: "21px",
    },
  },
});

const SubNavbar = styled(Box)({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "1rem",
  background: "#0f0f0e",
  position: "absolute",
  left: 0,
  top: 0,
  width: "100%",
  height: "60px",
});

const CircleButtonsContainer = styled(Box)({
  display: "flex",
  gap: "8px",
  justifyContent: "space-around",
  marginTop: "20px",
  // cursor: "pointer",

  "& p": {
    fontFamily: "DM Sans",
    fontSize: "12px",
    fontWeight: 400,
    color: "#FFFFFF",
  },
});

const CircleBtn = styled(Box)({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  height: "72px",
  width: "72px",
  borderRadius: "50%",
  border: "2px solid #D6FC3E",
  marginBottom: "10px",

  "& img": {
    width: "25px",
    height: "25px",
  },
});

const TapToView = styled(Button)({
  marginTop: "20px",
  textTransform: "none",
  color: "#131316",
  backgroundColor: "#D6FC3E",
  fontFamily: "Inter",
  fontWeight: 700,
  fontSize: "13px",
  height: "62px",
  borderRadius: "8px",
  "& img": {
    marginRight: "5px",
  },
  "&:hover": {
    backgroundColor: "#D6FC3E",
  },
});

const MoneySection = styled(Box)({
  display: "flex",
  flexDirection: "column",
  marginTop: "30px",
});

const SectionHeading = styled(Box)({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  "& h1": {
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "18px",
    color: "#FFFFFF",
  },
  "& span": {
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "12px",
    color: "#A4A6AC",
    cursor: "pointer",
  },
});

const MoneyButtonsContainer = styled(Box)({
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  marginTop: "20px",
  gap: "30px",
  "& .btn": {
    display: "flex",
    flexDirection: "column",
    width: "79px",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    gap: "10px",
    "& p": {
      fontFamily: "DM Sans",
      fontSize: "12px",
      fontWeight: 700,
      color: "#F9FAFB",
      textAlign: "center",
    },
  },
});

const MakeMoneyBtn = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#1a1c22",
  width: "75px",
  height: "75px",
  borderRadius: "10px",
  "& img": {
    width: "34px",
  },
});

const Mcontainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "auto",
  height: "auto",
  gap: "8px",
  marginTop: "10px",
  position: "relative",
  marginLeft: "auto",

  "& img": {
    width: "10px",
    height: "5px",
    fill: "#D6FC3E",
  },
  "& h2": {
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "10px",
    color: "#FFFFFF",
  },
});

const circleButtonData = [
  { src: "/T1.svg", text: "Earn", link: "/workOnline" },
  { src: "/E1.svg", text: "Trade", link: "/copytrading/proTraders" },
  { src: "/X1.svg", text: "Swap", link: "/instant-pay/ip2p" },
  { src: "/gift.svg", text: "Gifts", link: "/news"},
];




const moneyButtonData = [
  {
    src: "/Copy.svg",
    text: "Guides",
    link: "/workOnline#make-money-guides",
  },
  {
    src: "/MoneyBlogs.svg",
    text: "Blogs",
    link: "/workOnline#make-money-blogs",
  },
  {
    src: "/MoneyTrends.svg",
    text: "Trends",
    link: "/workOnline#make-money-trends",
  },
  {
    src: "/Copy.svg",
    text: "Copy Trading",
    link: "/copytrading/proTraders",
  },
  {
    src: "/IP2P.svg",
    text: "iP2P",
    link: "/instant-pay/ip2p",
  },
  {
    src: "/Save.svg",
    text: "Save & Earn",
    link: "#",
  },
];

const CarouselData = [
  {
    header: "",
    description: "Africa's Mega App For All Things Dollars.",
    image: "/homepage2/CopyTrading.svg",
  },
  {
    header: "Learn, Earn",
    description:
      "Empower yourself with financial knowledge and tools through DollarApp.",
    image: "/homepage2/LearnEarn.svg",
  },
  {
    header: "Grow Wealth",
    description:
      "Grow  your wealth effortlessly with Dollarapp, your finance companion.",
    image: "/homepage2/GrowWealth.svg",
  },
];

const CarouselData2 = [
  {
    header: "",
    description: ["Powered By ", "Web3 & Blockchain", " Technologies"],
    image: "/homepage2/CopyTrading.svg",
  },
  {
    header: "",
    description: ["Powered By ", "Web3 & Blockchain", " Technologies"],
    image: "/homepage2/LearnEarn.svg",
  },
  {
    header: "",
    description: ["Powered By ", "Web3 & Blockchain", " Technologies"],
    image: "/homepage2/GrowWealth.svg",
  },
];

const Homepage = () => {
  const router = useRouter();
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
    <DefaultLayout pageTitle="Dollars App">
      <HomepageContainer>
        {/* <SubNavbar>
          <NavbarLogo>
            <img src="/homepage2/logo.svg" alt="logo" />
          </NavbarLogo>
          <Box sx={{ display: "flex", flexDirection: "row" }}>
            <IconButton>
              <SearchOutlinedIcon sx={{ color: "#fff", fontSize: "24px" }} />
            </IconButton>
            <IconButton>
              <MenuIcon sx={{ color: "#fff", fontSize: "24px" }} />
            </IconButton>
          </Box>
        </SubNavbar> */}

<h1>
  Africa's <span className="mega-app">Mega App</span><br />
  for All Things<br />
  <span className="dollar-container">
    <img src="/ds.svg" alt="$" className="dollar-sign" /> Dollars
  </span>
</h1>

        {/* <CarouselContainer sx={{ mt: "30px", mb: "10px" }}> */}
        {/* <AliceCarousel
    items={CarouselData.map((item, index) => (
      <CarouselItem
        backgroundImage="/homepage2/CardBgImage.svg"
        key={index}
        sx={{ width: "100%", height: "190px" }}
      >
        <FlexRowItems
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px",
          }}
        >
          <FlexColumnItems
            sx={{
              width: "50%",
              header: {
                fontFamily: "DM Sans",
                weight: "700",
                color: "#D6FC3E",
                fontSize: "18px",
              },
              p: {
                fontFamily: "DM Sans",
                weight: "400",
                color: "#FFF",
                fontSize: "12px",
              },
            }}
          >
            <header>{item.header}</header>
            <p>{item.description}</p>
            <BlueButton
              sx={{
                height: "31px !important",
                minWidth: "90px !important",
                width: "90px !important",
                ml: "0",
                borderRadius: "3px",
                fontSize: "12px",
                fontWeight: "500",
              }}
            >
              Start Now
            </BlueButton>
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
  /> */}

        {/* <CarouselItem
            backgroundImage="/homepage2/CardBgImage.svg"
            sx={{ width: "100%", height: "190px" }}
          >
            <FlexRowItems
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
                padding: "20px",
              }}
            >
              <FlexColumnItems
                sx={{
                  width: "50%",
                  header: {
                    fontFamily: "DM Sans",
                    weight: "700",
                    color: "#D6FC3E",
                    fontSize: "18px",
                  },
                  p: {
                    fontFamily: "DM Sans",
                    weight: "400",
                    color: "#FFF",
                    fontSize: "18px",
                  },
                }}
              >
                <header>{CarouselData[0].header}</header>
                <p>{CarouselData[0].description}</p> */}
        {/* <BlueButton
          sx={{
            height: "31px !important",
            minWidth: "90px !important",
            width: "90px !important",
            ml: "0",
            borderRadius: "3px",
            fontSize: "12px",
            fontWeight: "500",
          }}
        >
          Start Now
        </BlueButton> */}
        {/* </FlexColumnItems>
              <img src={CarouselData[0].image} alt={CarouselData[0].header} />
            </FlexRowItems>
          </CarouselItem>
        </CarouselContainer> */}

<CircleButtonsContainer>
  {circleButtonData.map(({ src, text, link }, index) => (
    <a href={link} key={index} style={{ textDecoration: 'none', color: 'inherit' }}>
      <FlexColumnItems sx={{ cursor: "pointer" }}>
        <CircleBtn>
          <img src={src} alt={text} />
        </CircleBtn>
        <p>{text}</p>
      </FlexColumnItems>
    </a>
  ))}
</CircleButtonsContainer>

<Mcontainer>
  <img src="/dropdown.svg" alt="$" className="dollar-sign" />
  <h2>More</h2>
</Mcontainer>
<CarouselContainer sx={{ mt: "30px", mb: "10px" }}>
  {/* <AliceCarousel
    items={CarouselData2.map((item, index) => (
      <CarouselItem
        backgroundImage="/homepage2/CardBgImage.svg"
        key={index}
        sx={{ width: "100%", height: "190px" }}
      >
        <FlexRowItems
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px",
          }}
        >
          <FlexColumnItems
            sx={{
              width: "100%",
              header: {
                fontFamily: "DM Sans",
                fontWeight: "700",
                color: "#D6FC3E",
                fontSize: "18px",
              },
              p: {
                fontFamily: "DM Sans",
                fontWeight: "700",
                color: "#FFF",
                fontSize: "18px",
                marginBottom: "60px",
                display: "inline",
              },
              span: {
                fontFamily: "DM Sans",
                fontWeight: "700",
                color: "#D6FC3E",
                fontSize: "18px",
                display: "inline",
              },
            }}
          >
            <header>{item.header}</header>
            <p>
              {item.description[0]}
              <span>{item.description[1]}</span>
              {item.description[2]}
            </p>
            {/* <BlueButton
              sx={{
                height: "31px !important",
                minWidth: "90px !important",
                width: "90px !important",
                ml: "0",
                borderRadius: "3px",
                fontSize: "12px",
                fontWeight: "500",
              }}
            >
              Start Now
            </BlueButton> */}
          {/* </FlexColumnItems>
          <img src={item.image} alt={item.header} />
        </FlexRowItems> */}
      {/* </CarouselItem> */}
    {/* ))} */}
    {/* responsive={responsive}
    disableDotsControls={false}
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
      const correctIndex = event.item % CarouselData2.length;
      setActiveIndex(correctIndex);
    }}
    onResized={() => setInfinite(false)}
  /> */}
  {/* <CarouselCustomDots
    itemsCount={CarouselData2.length}
    onDotClick={onDotClick}
    activeIndex={activeIndex}
  /> */} 

  {/* Static Card */}
  <CarouselItem
    backgroundImage="/homepage2/CardBgImage.svg"
    sx={{ width: "100%", height: "190px",  }}
  >
    <FlexRowItems
      sx={{
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <FlexColumnItems
        sx={{
          width: "100%",
          alignItems: "center",
          justifyContent: "center",
          header: {
            fontFamily: "DM Sans",
            fontWeight: "700",
            color: "#D6FC3E",
            fontSize: "18px",
          },
          p: {
            fontFamily: "DM Sans",
            fontWeight: "700",
            color: "#FFF",
            fontSize: "18px",
            marginBottom: "60px",
            display: "inline",
          },
          span: {
            fontFamily: "DM Sans",
            fontWeight: "700",
            color: "#D6FC3E",
            fontSize: "18px",
            display: "inline",
          },
        }}
      >
        <header>{CarouselData2[0].header}</header>
        <p>
          {CarouselData2[0].description[0]}
          <span>{CarouselData2[0].description[1]}</span>
          {CarouselData2[0].description[2]}
        </p>
        {/* <BlueButton
          sx={{
            height: "31px !important",
            minWidth: "90px !important",
            width: "90px !important",
            ml: "0",
            borderRadius: "3px",
            fontSize: "12px",
            fontWeight: "500",
          }}
        >
          Start Now
        </BlueButton> */}
      </FlexColumnItems>
      {/* <img src={CarouselData2[0].image} alt={CarouselData2[0].header} /> */}
    </FlexRowItems>
  </CarouselItem>
</CarouselContainer>



        {!isTapped && (
          <TapToView onClick={handleTapToView}>
            <img src="/homepage2/tapIcon.svg" alt="" />
            Tap To view Today’s Dollar Rates
          </TapToView>
        )}

        {isTapped && (
          <Box
            sx={{
              position: "fixed",
              display: "flex",
              background: "rgba(0, 0, 0, 0.5)",
              backdropFilter: "blur(4px)",
              zIndex: 100,
              top: "0",

              "@media (min-width: 600px)": {
                width: "396px",
                height: "100%",
                left: "50%",
                transform: "translateX(-50%)",
              },
              "@media (max-width: 599px)": {
                width: "100%",
                height: "100%",
                left: "50%",
                transform: "translateX(-50%)",
              },
            }}
          >
            <Box
              sx={{
                display: "flex",
                position: "relative",
                width: "94%",
                margin: "auto",
              }}
            >
              <RatesCardComponent toggleShow={handleTapToView} />
            </Box>
          </Box>
        )}
        <MoneySection>
          <SectionHeading>
            <h1>Earn Dollars</h1>
            <span>See more</span>
          </SectionHeading>
          <MoneyButtonsContainer>
            {moneyButtonData.map(({ src, text, link }, index) => (
              <Box
                key={index}
                className="btn"
                onClick={() => router.push(`${link}`)}
              >
                <MakeMoneyBtn>
                  <img src={src} alt="" />
                </MakeMoneyBtn>
                <p>{text}</p>
              </Box>
            ))}
          </MoneyButtonsContainer>
        </MoneySection>

        <FlexRowItems
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px",
            height: "166px",
            marginY: "30px",
            borderRadius: "8px",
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
            <header>Join Our Trading Challenges & Earn</header>
            <BlueButton
              sx={{
                height: "31px !important",
                minWidth: "90px !important",
                width: "90px !important",
                ml: "0",
                borderRadius: "3px",
                fontSize: "12px",
                fontWeight: "500",
              }}
            >
              Explore
            </BlueButton>
          </FlexColumnItems>
          <img src="/homepage2/JoinOurTrades.svg" alt="JoinOurTrades" />
        </FlexRowItems>

        <Homepage2 />
        <Homepage3 />
        <ExpertGuides />
        <Homepage4 />
      </HomepageContainer>
    </DefaultLayout>
  );
};

export default Homepage;
