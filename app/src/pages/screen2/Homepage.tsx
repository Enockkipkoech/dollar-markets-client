import React, { useCallback, useRef, useState } from "react";
import DefaultLayout from "@/components/layouts";
import {
  Box,
  Button,
  ClickAwayListener,
  IconButton,
  styled,
  Typography
} from "@mui/material";
import RatesCardComponent from "@/components/rates-converter";
import {
  CarouselContainer,
  CarouselCustomDotsContainer,
  CarouselItem
} from "@/styles/pwaHome.styles";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import {
  FlexColumnItems,
  FlexRowItems,
  IconContainer
} from "@/styles/account-styles";
import { BlueButton } from "@/styles/Buttons";
import Homepage2 from "./Homepage2";
import Homepage3 from "./Homepage3";
import Homepage4 from "./Homepage4";
import ExpertGuides from "./ExpertGuides";
import { useRouter } from "next/router";
import Image from "next/image";

const HomepageContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  // margin:"50px",
  // background: "#121317",
  marginBottom: "50px",
  marginTop: "50px",
  // padding: "10px 10px 30px 10px",
  h1: {
    fontFamily: "DM Sans, sans-serif",
    fontWeight: 700,
    fontSize: "28px",
    color: "#FFF",
    margin: 0,
    lineHeight: 1.5,
    "& .mega-app": {
      color: "#D6FC3E"
    },
    "& .dollar-container": {
      display: "flex",
      alignItems: "center",
      gap: "8px"
    },
    "& .dollar-sign": {
      width: "21px",
      height: "21px"
    }
  }
});
const PoweredText = styled(Box)({
  h6: {
    fontFamily: "DM Sans, sans-serif",
    fontWeight: 700,
    fontSize: "10px",
    color: "#FFF",
    margin: 0,
    lineHeight: 1.5,
    "& .powered": {
      color: "#A8C538"
    }
  }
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
  height: "60px"
});

const CircleButtonsContainer = styled(Box)({
  display: "flex",
  gap: "8px",
  justifyContent: "space-around",
  marginTop: "50px",
  // cursor: "pointer",

  "& p": {
    fontFamily: "DM Sans",
    fontSize: "12px",
    fontWeight: 400,
    color: "#FFFFFF",
    textAlign: "center"
  }
});

const CircleBtn = styled(Box)({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  height: "56px",
  width: "56px",
  borderRadius: "50%",
  border: "2px solid #D6FC3E",
  marginBottom: "10px",

  "& img": {
    width: "25px",
    height: "25px"
  }
});

const TapToView = styled(Button)({
  marginTop: "32px",
  textTransform: "none",
  color: "#FFFFFF",
  backgroundColor: "#1A1C22",
  fontFamily: "Inter",
  fontWeight: 700,
  fontSize: "13px",
  height: "62px",
  borderRadius: "8px",
  "& img": {
    marginRight: "5px"
  },
  "&:hover": {
    backgroundColor: "#D6FC3E",
    color: "#000000"
  }
});

const MoneySection = styled(Box)({
  display: "flex",
  flexDirection: "column",
  marginTop: "60px"
});

const Pcard = styled(Box)({
  display: "flex",
  height: "130px",
  backgroundImage: "url('/homepage2/CardBgImage.svg')",
  backgroundPosition: "center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  width: "100%",
  borderRadius: "10px",
  padding: "20px",
  marginTop: "30px",
  marginBottom: "10px"
  // "& h1": {
  //   fontFamily: "DM Sans",
  //   fontWeight: 700,
  //   fontSize: "16px",
  //   color: "#FFFFFF",
  // },
  // "& p": {
  //   fontFamily: "DM Sans",
  //   fontWeight: 400,
  //   fontSize: "12px",
  //   color: "#A4A6AC",
  // },
});

const SectionHeading = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "",
  alignItems: "flex-start",
  "& h1": {
    fontFamily: "DM Sans",
    fontWeight: 700,
    fontSize: "24px",
    color: "#FFFFFF"
  },
  "& span": {
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "11px",
    color: "#575B66"
  }
});

const StartButton = styled(Button)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#D6FC3E",
  // not capitalaizing texts
  textTransform: "none",
  width: "305px",
  height: "50px",
  borderRadius: "8px",
  fontFamily: "DM Sans",
  fontWeight: 700,
  fontSize: "14px",
  color: "#131316",
  cursor: "pointer",
  // hover
  "&:hover": {
    background: "#D6FC3E"
  }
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
      textAlign: "center"
    }
  }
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
    width: "34px"
  }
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
    fill: "#D6FC3E"
  },
  "& h2": {
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "10px",
    color: "#FFFFFF"
  }
});
const TurnTradeContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "flex-start",
  marginTop: "60px",
  ".trade-moves": {
    color: "#A3A3A4",
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "12px",
    marginTop: "10px"
  },
  ".reward-text": {
    color: "#A3A3A4",
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "15.5px",
    marginTop: "30px"
  }
});

const CopyTradingContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "flex-start",
  marginTop: "60px",
  background: "#1A1C22",
  ".trade-moves": {
    color: "#A3A3A4",
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "12px",
    marginTop: "10px"
  }
});

const SwapContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "flex-start",
  marginTop: "60px",
  background: "#18181C",
  borderRadius: "16px",
  padding: "10px",
  gap: "20px",
  ".swap-dollars": {
    color: "#A1A1A2",
    fontFamily: "DM Sans",
    fontWeight: 300,
    fontSize: "16px"
  }
});

const StepsContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "flex-start",
  marginTop: "60px",
  gap: "20px",
  ".heading": {
    width: "100%",
    color: "#FFFFFF",
    fontFamily: "DM Sans",
    fontWeight: 700,
    fontSize: "32px",
    textAlign: "center"
  },
  ".title": {
    color: "#FFFFFF",
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "16.88px"
  },
  ".content": {
    color: "#A1A1A2",
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "12px"
  }
});

const DollarContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-start",
  alignItems: "flex-start",
  marginTop: "60px",

  gap: "10px",
  "& img": {
    width: "292px",
    height: "209px"
  },
  ".content": {
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "16px",
    color: "#E2E3E7"
  }
});
const circleButtonData = [
  { src: "/T1.svg", text: "Earn", link: "/workOnline" },
  { src: "/E1.svg", text: "Trade", link: "/grow-money" },
  { src: "/X1.svg", text: "Swap", link: "/instant-pay/ip2p" },
  { src: "/gift.svg", text: "Gifts", link: "/news" }
];

const moneyButtonData = [
  {
    src: "/Copy.svg",
    text: "Guides",
    link: "/workOnline#make-money-guides"
  },
  {
    src: "/MoneyBlogs.svg",
    text: "Blogs",
    link: "/workOnline#make-money-blogs"
  },
  {
    src: "/MoneyTrends.svg",
    text: "Trends",
    link: "/workOnline#make-money-trends"
  },
  {
    src: "/Copy.svg",
    text: "Copy Trading",
    link: "/copytrading/proTraders"
  },
  {
    src: "/IP2P.svg",
    text: "iP2P",
    link: "/instant-pay/ip2p"
  },
  {
    src: "/Save.svg",
    text: "Save & Earn",
    link: "#"
  }
];

const CarouselData = [
  {
    header: "",
    description: "Africa's Mega App For All Things Dollars.",
    image: "/homepage2/CopyTrading.svg"
  },
  {
    header: "Learn, Earn",
    description:
      "Empower yourself with financial knowledge and tools through DollarApp.",
    image: "/homepage2/LearnEarn.svg"
  },
  {
    header: "Grow Wealth",
    description:
      "Grow  your wealth effortlessly with Dollarapp, your finance companion.",
    image: "/homepage2/GrowWealth.svg"
  }
];

const CarouselData2 = [
  {
    header: "",
    description: ["Powered By ", "Web3 & Blockchain", " Technologies"],
    image: "/homepage2/CopyTrading.svg"
  },
  {
    header: "",
    description: ["Powered By ", "Web3 & Blockchain", " Technologies"],
    image: "/homepage2/LearnEarn.svg"
  },
  {
    header: "",
    description: ["Powered By ", "Web3 & Blockchain", " Technologies"],
    image: "/homepage2/GrowWealth.svg"
  }
];

const stepsData = [
  {
    image: "/homepage2/register.svg",
    title: "Register as a copy trader",
    content: "Head over to the Copy Trading section and register as a trader"
  },
  {
    image: "/homepage2/follow.svg",
    title: "Follow  & Copy Top Traders",
    content:
      "Follow & copy top traders to maximize your profits effortlessly today"
  },
  {
    image: "/homepage2/win.svg",
    title: "Win & Share with community",
    content:
      "Follow & copy top traders to maximize your profits effortlessly today"
  }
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
    599: { items: 1 }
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
          Africa's <span className="mega-app">Mega App</span> for
          <br />
          All Things Dollars
          <br />
          {/* <span className="dollar-container">
            <img src="/ds.svg" alt="$" className="dollar-sign" /> Dollars
          </span> */}
        </h1>
        <PoweredText>
          <h6>
            Powered By{" "}
            <span className="powered">Web3 & Blockchain Technologies</span>
          </h6>
        </PoweredText>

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
            <a
              href={link}
              key={index}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <FlexColumnItems sx={{ cursor: "pointer" }}>
                <CircleBtn>
                  <img src={src} alt={text} />
                </CircleBtn>
                <p>{text}</p>
              </FlexColumnItems>
            </a>
          ))}
        </CircleButtonsContainer>

        {/* <Mcontainer>
          <img src="/dropdown.svg" alt="$" className="dollar-sign" />
          <h2>More</h2>
        </Mcontainer> */}
        {/* <Pcard>
          <FlexRowItems
            sx={{
              justifyContent: "center",
              alignItems: "center",
              padding: "20px",
              display: "flex"
            }}
          >
            <FlexColumnItems
              sx={{
                width: "100%",
                alignItems: "center",
                justifyContent: "center",
                display: "flex",
                marginTop: "55px",
                header: {
                  fontFamily: "DM Sans",
                  fontWeight: "700",
                  color: "#D6FC3E",
                  fontSize: "18px"
                },
                p: {
                  fontFamily: "DM Sans",
                  fontWeight: "700",
                  color: "#FFF",
                  fontSize: "18px",
                  marginBottom: "60px",
                  display: "inline"
                },
                span: {
                  fontFamily: "DM Sans",
                  fontWeight: "700",
                  color: "#D6FC3E",
                  fontSize: "18px",
                  display: "inline"
                }
              }}
            >
              <header>{CarouselData2[0].header}</header>
              <p>
                {CarouselData2[0].description[0]}
                <span>{CarouselData2[0].description[1]}</span>
                {CarouselData2[0].description[2]}
              </p>
    
            </FlexColumnItems>
          </FlexRowItems>
        </Pcard> */}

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
                transform: "translateX(-50%)"
              },
              "@media (max-width: 599px)": {
                width: "100%",
                height: "100%",
                left: "50%",
                transform: "translateX(-50%)"
              }
            }}
          >
            <Box
              sx={{
                display: "flex",
                position: "relative",
                width: "94%",
                margin: "auto"
              }}
            >
              <RatesCardComponent toggleShow={handleTapToView} />
            </Box>
          </Box>
        )}
        <MoneySection>
          <SectionHeading>
            <h1>Earn Dollars</h1>
            <span>Explore these features to maximize your dolllars</span>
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
          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "25px"
            }}
          >
            <StartButton>Start today!</StartButton>
          </Box>
        </MoneySection>

        <TurnTradeContainer>
          <h1>
            Turn <span className="mega-app">Trade Moves</span>
            <br />
            into Dollars
            <br />
          </h1>

          <span className="trade-moves">
            Want to grow your Dollars? Trading is your key. Here's how it works:
            Buy low and sell high - pocket the difference. Simple! With Dollars
            App, trade it all: Stocks, Commodities, Forex, Crypto, and ETFs.
            Your next trade could be your best yet!
          </span>
        </TurnTradeContainer>

        <StepsContainer>
          <span className="heading">Earn In 3 steps</span>

          {/* map stepsData */}
          {stepsData.map((item, index) => (
            <Box
              sx={{ display: "flex", alignItems: "center", gap: "20px" }}
              key={index}
            >
              <div>
                <img src={item.image} alt="step" />
              </div>
              <Box
                sx={{ display: "flex", flexDirection: "column", gap: "5px" }}
              >
                <span className="title">{item.title}</span>
                <span className="content">{item.content}</span>
              </Box>
            </Box>
          ))}

          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "25px"
            }}
          >
            <StartButton>Get Started</StartButton>
          </Box>
        </StepsContainer>

        <SwapContainer>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              width: "100%",
              justifyContent: "center"
            }}
          >
            <Image
              src="/homepage2/swap.png"
              alt="swap"
              width={248}
              height={124}
            />
          </Box>
          <h1>
            Swap <span className="mega-app">Dollars</span>
            <br />
            Hussle free
            <br />
          </h1>
          <span className="swap-dollars">
            You’re One Step Away from Making your First Dollar with Dollars App
          </span>

          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "25px"
            }}
          >
            <StartButton>Get Started</StartButton>
          </Box>
        </SwapContainer>

        <TurnTradeContainer>
          <h1>
            Get Rewarded
            <br />
            for using Dollars
            <br />
            App
            <br />
          </h1>
          <span className="reward-text">
            Join Dollars App today to earn dollars effortlessly! Unlock endless
            opportunities and cash rewards.
            <br />
            <br />
            <span style={{ fontWeight: "700",color:"#FFFFFF" }}>
              {" "}
              Airdrops, Sign Up Bonuses & More Await
            </span>
          </span>
          <Box
            sx={{
              display: "flex",
              width: "100%",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "20px"
            }}
          >
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontSize: "17.3px",
                fontWeight: "600",
                color: "#D6FC3E",
                paddingLeft: "20px",
                display: "flex",
                alignItems: "center",
                gap: "10px"
              }}
            >
              Learn more
              <svg
                width="16"
                height="18"
                viewBox="0 0 16 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 3.5L11 8.5L6 13.5"
                  stroke="#D6FC3E"
                  stroke-width="1.5"
                />
              </svg>
            </Typography>
            <Image
              src="/homepage2/cube.svg"
              alt="GetRewarded"
              width={145}
              height={192}
            />
          </Box>
        </TurnTradeContainer>

        <DollarContainer>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              width: "100%"
            }}
          >
            <img src="/homepage2/dollar.png" alt="GetDollars" />
          </Box>
          <h1 style={{ marginTop: "10px" }}>
            Get <span className="mega-app">Dollars</span> from
            <br />
            Open Market
            <br />
          </h1>
          <span className="content">
            You’re One Step Away from Making your First Dollar with Dollars App
          </span>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "25px"
            }}
          >
            <StartButton>Get Started</StartButton>
          </Box>
        </DollarContainer>

        {/* <FlexRowItems
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px",
            height: "166px",
            marginY: "30px",
            borderRadius: "8px"
          }}
        >
          <FlexColumnItems
            sx={{
              header: {
                fontFamily: "DM Sans",
                weight: "700",
                color: "#FFF",
                fontSize: "18px"
              }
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
                fontWeight: "500"
              }}
            >
              Explore
            </BlueButton>
          </FlexColumnItems>
          <img src="/homepage2/JoinOurTrades.svg" alt="JoinOurTrades" />
        </FlexRowItems> */}
        {/* <Homepage2 />
        <Homepage3 />
        <ExpertGuides />
        <Homepage4 /> */}
      </HomepageContainer>
    </DefaultLayout>
  );
};

export default Homepage;
