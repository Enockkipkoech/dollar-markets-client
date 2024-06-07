import React, { useCallback, useEffect, useRef, useState } from "react";
import { FlexRowItems } from "@/styles/account-styles";
import {
  CarouselButtons,
  RatesCard,
  RatesCardContainer,
  RatesInput,
} from "@/styles/pwaHome.styles";
import { Box, IconButton } from "@mui/material";
import CurrencyAutocomplete from "../currencySelectOptions";
import AliceCarousel from "react-alice-carousel";
import { useQuery } from "@apollo/client";
import {
  CRYPTO_RATES_CONVERTER,
  CURRENCY_RATES_CONVERTER,
} from "@/queries/rates";
import { CountriesData } from "./countries";

const currencies = [{ code: "USD", label: "USD", image: "/usd-flag.png" }];

const cryptoData = [
  { code: "BTC", label: "BTC", image: "/BTC.png" },
  { code: "ETH", label: "ETH", image: "/ETH.svg" },
  { code: "BNB", label: "BNB", image: "/BNB.svg" },
  { code: "SOL", label: "SOL", image: "/SOL.svg" },
];

const transformedCurrenciesData = () => {
  const currencies: { code: string; label: string; image: string }[] = [];
  CountriesData.forEach((countryObject) => {
    Object.entries(countryObject).forEach(([key, value]) => {
      currencies.push({
        code: key,
        label: value.code,
        image: `https://flagcdn.com/16x12/${value.flag}.png`,
      });
    });
  });
  return currencies;
};

//function to check number of strin before decimal point
function lengthBeforeDecimal(number) {
  const numberString = number.toString();
  const decimalIndex = numberString.indexOf(".");

  let lengthBeforeDecimal;
  if (decimalIndex !== -1) {
    lengthBeforeDecimal = decimalIndex;
  } else {
    // If no decimal point is found, consider the length of the whole string
    lengthBeforeDecimal = numberString.length;
  }
  return lengthBeforeDecimal;
}

const RatesCardComponent = () => {
  const [currencyInputAmount, setCurrencyInputAmount] = useState("1");
  const [cryptoInputAmount, setCryptoInputAmount] = useState("1");
  const [activeRateType, setActiveRateType] = useState("dollar");
  const [activeCryptoRateType, setCryptoActiveRateType] = useState("crypto");
  const [selectedDollar, setSelectedDollar] = useState("USD");
  const [selectedCryptoItem, setSelectedCryptoItem] = useState("BTC");
  const [selectedTransformedCurrencyItem, setSelectedTransformedCurrencyItem] =
    useState("KES");

  //payload state
  const [baseCurrency, setBaseCurrency] = useState(selectedDollar);
  const [currency, setCurrency] = useState(selectedTransformedCurrencyItem);
  const [cryptoBaseCurrency, setCryptoBaseCurrency] = useState(currency);

  //useEffect to update dollar section states onselect
  useEffect(() => {
    if (activeRateType === "dollar") {
      setBaseCurrency(selectedDollar);
      setCurrency(selectedTransformedCurrencyItem);
    } else if (activeRateType === "africa") {
      setBaseCurrency(selectedTransformedCurrencyItem);
      setCurrency(selectedDollar);
    }
  }, [activeRateType, selectedDollar, selectedTransformedCurrencyItem]);

  //useEffect to update crypto section states onselect
  useEffect(() => {
    if (activeCryptoRateType === "crypto") {
      setCurrency(selectedTransformedCurrencyItem);
      setCryptoBaseCurrency(selectedTransformedCurrencyItem);
    } else if (activeCryptoRateType === "africa") {
      setCurrency(selectedTransformedCurrencyItem);
      setCryptoBaseCurrency(selectedCryptoItem);
    }
  }, [
    activeCryptoRateType,
    selectedCryptoItem,
    selectedTransformedCurrencyItem,
  ]);

  //carousel states
  const carouselRef: any = useRef();
  const [activeIndex, setActiveIndex] = useState(1);
  const [responsive] = useState({
    0: { items: 1 },
    599: { items: 1 },
  });
  //carousel dot on click function
  const onDotClick = useCallback((index: number) => {
    carouselRef.current.slideTo(index); // Function to change slide
  }, []);

  //switch rates function, using a callback to avoid infinite loop
  const handleSwitchDollarRates = useCallback(() => {
    if (activeRateType === "dollar") {
      setActiveRateType("africa");
      setCurrency(selectedDollar);
      setBaseCurrency(selectedTransformedCurrencyItem);
    } else if (activeRateType === "africa") {
      setBaseCurrency(selectedDollar);
      setCurrency(selectedTransformedCurrencyItem);
      setActiveRateType("dollar");
    }
  }, [activeRateType, selectedDollar, selectedTransformedCurrencyItem]);

  //switch crypto rates function, using a callback to avoid infinite loop
  const handleSwitchCryptoRates = useCallback(() => {
    if (activeCryptoRateType === "crypto") {
      setCryptoActiveRateType("africa");
      setCurrency(selectedTransformedCurrencyItem);
      setCryptoBaseCurrency(selectedTransformedCurrencyItem);
    } else if (activeCryptoRateType === "africa") {
      setCryptoActiveRateType("crypto");
      setCurrency(selectedTransformedCurrencyItem);
      setCryptoBaseCurrency(selectedCryptoItem);
    }
  }, [
    activeCryptoRateType,
    selectedCryptoItem,
    selectedTransformedCurrencyItem,
  ]);

  //get currency rates for Dollars section
  const {
    data: currencyRates,
    loading: isLoadingCurrencyRates,
    error: currencyError,
    refetch: refetchCurrencyRates,
  } = useQuery(CURRENCY_RATES_CONVERTER, {
    variables: {
      input: {
        base_currency: baseCurrency,
        currency: currency,
        value: currencyInputAmount,
      },
    },
  });

  //refetch to get currency rates for Dollar section
  useEffect(() => {
    //timeout interval
    const interval = setInterval(() => {
      refetchCurrencyRates();
    }, 1000 * 60 * 5);
    return () => clearInterval(interval);
  }, [currencyInputAmount, refetchCurrencyRates]);

  //get crypto rates for Crypto section
  const {
    data: cryptoRates,
    loading: isLoadingCryptoRates,
    error: cryptoError,
    refetch: refetchCryptoRates,
  } = useQuery(CRYPTO_RATES_CONVERTER, {
    variables: {
      input: {
        currency: currency,
      },
    },
  });

  //refetch to get currency rates for Crypto section
  useEffect(() => {
    //timeout interval
    const interval = setInterval(() => {
      refetchCryptoRates();
    }, 1000 * 60 * 5);
    return () => clearInterval(interval);
  }, [cryptoInputAmount, refetchCryptoRates]);

  //formatting currency rates to Number
  const formattedCurrencyRateValue = Number(
    currencyRates?.currencyRate?.data.value
  );

  function getFormattedCryptoRateValue() {
    let zeroValue = 0;
    const inputValue = Number(cryptoInputAmount.trim());
    const cryptoValue = Number(
      cryptoRates?.cryptoRate?.data?.[selectedCryptoItem]?.value
    );
    if (
      cryptoInputAmount.trim() === "" ||
      Number(cryptoInputAmount.trim()) <= 0
    ) {
      return zeroValue.toFixed(2);
    } else if (activeCryptoRateType === "crypto") {
      return inputValue * cryptoValue;
    } else {
      let value = inputValue / cryptoValue;
      if (value < 1) {
        return value.toFixed(10);
      } else {
        return value.toFixed(5);
      }
    }
  }

  const cards = [
    <RatesCard>
      <h1>Today’s Dollar Rates</h1>
      <FlexRowItems
        sx={{
          justifyContent: "space-between",
          mt: "15px",
          width: "100%",
          alignItems:
            Number(formattedCurrencyRateValue).toFixed(2).length > 8
              ? "center"
              : "",
          transition: "all 0.5s ease-in-out",
          ".span": {
            fontSize:
              formattedCurrencyRateValue.toFixed(2).toString().length > 15
                ? ""
                : formattedCurrencyRateValue.toFixed(2).toString().length > 8
                ? "15px"
                : "",
          },
        }}
      >
        <Box className="graph">
          <img src="/ratesGraph.svg" />
        </Box>
        <h2
          style={{
            fontSize:
              formattedCurrencyRateValue.toFixed(2).toString().length > 15
                ? ""
                : formattedCurrencyRateValue.toFixed(2).toString().length > 8
                ? "22px"
                : "",
          }}
        >
          <span className="span">{currency}</span>
          {isNaN(Number(formattedCurrencyRateValue)) &&
          currencyInputAmount.trim() === "1" &&
          activeRateType === "dollar"
            ? "130.9"
            : "0.01"}

          {!isNaN(Number(formattedCurrencyRateValue)) && (
            <>
              {currencyInputAmount.trim() !== ""
                ? (function () {
                    const formattedValue =
                      formattedCurrencyRateValue.toFixed(2);
                    return formattedValue.length > 15
                      ? Number(formattedValue).toExponential(2)
                      : formattedValue;
                  })()
                : "0.00"}
            </>
          )}
        </h2>
        <Box
          className="arrowUPDown"
          id="switcher-icon"
          onClick={handleSwitchDollarRates}
        >
          <IconButton sx={{ padding: "5px" }}>
            <img src="/arrowUpDown.svg" />
          </IconButton>
        </Box>
      </FlexRowItems>

      <RatesInput>
        <label>Amount</label>
        <input
          type="number"
          placeholder="1.00"
          value={currencyInputAmount}
          onChange={(e) => setCurrencyInputAmount(e.target.value)}
          style={{
            border:
              currencyInputAmount.trim() !== "" &&
              Number(currencyInputAmount) <= 0
                ? "1px solid red"
                : "",
          }}
        />
      </RatesInput>

      <Box
        className="rates-token-switcher"
        sx={{
          //row-reverse
          flexDirection:
            activeRateType === "dollar" ? "row" : "row-reverse !important",
        }}
      >
        <CurrencyAutocomplete
          selectedCurrencyItem={selectedDollar}
          setSelectedCurrencyItem={setSelectedDollar}
          selectData={currencies}
          id="usd"
        />
        <CurrencyAutocomplete
          selectedCurrencyItem={selectedTransformedCurrencyItem}
          setSelectedCurrencyItem={setSelectedTransformedCurrencyItem}
          selectData={transformedCurrenciesData()}
          id="other-currencies"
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
          <span>{cryptoBaseCurrency}</span>

          {isNaN(Number(getFormattedCryptoRateValue())) &&
          cryptoInputAmount.trim() === "1" &&
          activeCryptoRateType === "crypto"
            ? "71,816.00"
            : "0.0000139245"}

          {!isNaN(Number(getFormattedCryptoRateValue())) && (
            <>
              {(function () {
                const formattedValue = getFormattedCryptoRateValue();
                return lengthBeforeDecimal(formattedValue) > 15
                  ? Number(formattedValue).toExponential(2)
                  : formattedValue;
              })()}
            </>
          )}
        </h2>
        <Box
          className="arrowUPDown"
          id="switcher-icon"
          onClick={handleSwitchCryptoRates}
        >
          <IconButton sx={{ padding: "5px" }}>
            <img src="/arrowUpDown.svg" />
          </IconButton>
        </Box>
      </FlexRowItems>
      <RatesInput>
        <label>Amount</label>
        <input
          type="number"
          placeholder="1.00"
          value={cryptoInputAmount}
          onChange={(e) => setCryptoInputAmount(e.target.value)}
        />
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
        <CurrencyAutocomplete
          selectedCurrencyItem={selectedCryptoItem}
          setSelectedCurrencyItem={setSelectedCryptoItem}
          selectData={cryptoData}
          id="crypto-coins"
        />
        <CurrencyAutocomplete
          selectedCurrencyItem={selectedTransformedCurrencyItem}
          setSelectedCurrencyItem={setSelectedTransformedCurrencyItem}
          selectData={transformedCurrenciesData()}
          id="other-currencies"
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
        // autoPlayInterval={3000}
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
