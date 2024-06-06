import React, { useCallback, useRef, useState } from "react";
import { FlexRowItems } from "@/styles/account-styles";
import {
  CarouselButtons,
  RatesCard,
  RatesCardContainer,
  RatesInput,
} from "@/styles/pwaHome.styles";
import { Box, IconButton } from "@mui/material";
import CurrencyAutocomplete from "./currencySelectOptions";
import AliceCarousel from "react-alice-carousel";

const currencies = [{ code: "USD", label: "USD", image: "/usd-flag.png" }];

const africaCurrencies = [{ code: "KES", label: "KES", image: "/ke-flag.png" }];

const cryptoData = [{ code: "BTC", label: "BTC", image: "/BTC.png" }];

const RatesCardComponent = () => {
  const [activeRateType, setActiveRateType] = useState("dollar");
  const [activeCryptoRateType, setCryptoActiveRateType] = useState("crypto");
  const carouselRef: any = useRef();
  const [activeIndex, setActiveIndex] = useState(1);
  const [responsive] = useState({
    0: { items: 1 },
    599: { items: 1 },
  });

  const onDotClick = useCallback((index: number) => {
    carouselRef.current.slideTo(index); // Function to change slide
  }, []);

  const handleSwitchDollarRates = () => {
    if (activeRateType === "dollar") {
      setActiveRateType("africa");
    }
    if (activeRateType === "africa") {
      setActiveRateType("dollar");
    }
  };

  const handleSwitchCryptoRates = () => {
    if (activeCryptoRateType === "crypto") {
      setCryptoActiveRateType("africa");
    }
    if (activeCryptoRateType === "africa") {
      setCryptoActiveRateType("crypto");
    }
  };

  const cards = [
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
        <Box
          className="arrowUPDown"
          id="switcher-icon"
          onClick={handleSwitchDollarRates}
        >
          <img src="/arrowUpDown.svg" />
        </Box>
      </FlexRowItems>

      <RatesInput>
        <label>Amount</label>
        <input type="number" placeholder="1.00" />
      </RatesInput>

      <Box
        className="rates-token-switcher"
        sx={{
          //row-reverse
          flexDirection:
            activeRateType === "dollar" ? "row" : "row-reverse !important",
        }}
      >
        <CurrencyAutocomplete selectData={currencies} id="usd" />
        <CurrencyAutocomplete
          selectData={africaCurrencies}
          id="africa-currencies"
        />
      </Box>
    </RatesCard>,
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
          <span>KES</span>70,002.34
        </h2>
        <Box
          className="arrowUPDown"
          id="switcher-icon"
          onClick={handleSwitchCryptoRates}
        >
          <img src="/arrowUpDown.svg" />
        </Box>
      </FlexRowItems>
      <RatesInput>
        <label>Amount</label>
        <input type="number" placeholder="1.00" />
      </RatesInput>
      <Box
        className="rates-token-switcher"
        sx={{
          flexDirection:
            activeCryptoRateType === "crypto"
              ? "row"
              : "row-reverse !important",
        }}
      >
        <CurrencyAutocomplete selectData={cryptoData} id="crypto-coins" />
        <CurrencyAutocomplete
          selectData={africaCurrencies}
          id="africa-currencies"
        />
      </Box>
    </RatesCard>,
  ];
  return (
    <RatesCardContainer>
      <AliceCarousel
        items={cards}
        responsive={responsive}
        disableDotsControls={true}
        infinite={false}
        autoPlay={false}
        autoPlayInterval={3000}
        disableButtonsControls={true}
        autoPlayControls={false}
        swipeDelta={50}
        touchTracking={true}
        mouseTracking={true}
        autoPlayStrategy={"default"}
        ref={carouselRef}
        onSlideChanged={(event) => {
          const correctIndex = event.item % cards.length;
          setActiveIndex(correctIndex);
        }}
      />
      <CarouselButtons>
        {Array.from({ length: cards.length }).map((_, index) => (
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
    </RatesCardContainer>
  );
};

export default RatesCardComponent;
