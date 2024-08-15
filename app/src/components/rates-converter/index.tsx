import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { FlexRowItems } from "@/styles/account-styles";
import {
  CarouselButtons,
  RatesCard,
  RatesCardContainer,
  RatesInput,
} from "@/styles/pwaHome.styles";
import { Box, ClickAwayListener, IconButton } from "@mui/material";
import CurrencyAutocomplete from "../currencySelectOptions";
import { useQuery } from "@apollo/client";
import {
  CRYPTO_RATES_CONVERTER,
  CURRENCY_RATES_CONVERTER,
} from "@/queries/rates";
import { CountriesData } from "./countries";
import {
  FormLabel,
  PercentageText,
  RateAmount,
  RateTitle,
} from "@/styles/Typos";
import { useTheme } from "@mui/material/styles";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";

export const numberWithCommas = ({
  x,
  decimal = 2,
}: {
  x: string;
  decimal?: number;
}) => {
  // Convert the scientific notation string to a number
  const num = Number(x);

  // Convert the number to a string with a fixed-point notation to ensure decimal representation
  const numStr = num.toFixed(decimal); // Use a large precision to cover very small numbers

  // Remove trailing zeros and the decimal point if there are no decimal places left
  const trimmedNumStr = numStr.replace(/\.?0+$/, "");

  // Split the number into integer and fractional parts
  const parts = trimmedNumStr.split(".");

  // Add commas to the integer part
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  // Join the integer and fractional parts
  return parts.join(".");
};

// const currencies = [{ code: "USD", label: "USD", image: "/usd-flag.png" }];

const cryptoData = [
  { code: "BTC", label: "BTC", image: "/BTC1.png" },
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
        image: `https://flagcdn.com/16x12/${value.flag}`,
      });
    });
  });
  return currencies;
};

//function to check number of strin before decimal point
function lengthBeforeDecimal(number) {
  const numberString = number?.toString();
  const decimalIndex = numberString?.indexOf(".");

  let lengthBeforeDecimal;
  if (decimalIndex !== -1) {
    lengthBeforeDecimal = decimalIndex;
  } else {
    // If no decimal point is found, consider the length of the whole string
    lengthBeforeDecimal = numberString?.length;
  }
  return lengthBeforeDecimal;
}

const RatesCardComponent = ({ toggleShow }: { toggleShow?: () => void }) => {
  const theme = useTheme();
  const [currencyInputAmount, setCurrencyInputAmount] = useState("1");
  const [cryptoInputAmount, setCryptoInputAmount] = useState("1");
  const [activeRateType, setActiveRateType] = useState("dollar");
  const [activeCryptoRateType, setCryptoActiveRateType] = useState("crypto");
  const [selectedDollar, setSelectedDollar] = useState("USD");
  const [selectedCryptoItem, setSelectedCryptoItem] = useState("BTC");
  const [selectedTransformedCurrencyItem, setSelectedTransformedCurrencyItem] =
    useState("KES");

  const [baseCurrency, setBaseCurrency] = useState(selectedDollar);
  const [currency, setCurrency] = useState(selectedTransformedCurrencyItem);
  const [currency1, setCurrency1] = useState(selectedTransformedCurrencyItem);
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
      setCurrency1(selectedTransformedCurrencyItem);
      setCryptoBaseCurrency(selectedCryptoItem);
    } else if (activeCryptoRateType === "africa") {
      setCurrency1(selectedCryptoItem);
      setCryptoBaseCurrency(selectedTransformedCurrencyItem);
    }
  }, [
    activeCryptoRateType,
    selectedCryptoItem,
    selectedTransformedCurrencyItem,
  ]);

  //carousel states
  const carouselRef: any = useRef();
  const [activeIndex, setActiveIndex] = useState(1);
  const [isDragging, setIsDragging] = useState(false);

  const [responsive] = useState({
    0: { items: 1 },
    599: { items: 1 },
  });

  // Function to go to a specific slide
  const goToSlide = (index) => {
    setActiveIndex(index);
    // Example: Scroll to the slide using refs
    carouselRef.current.scrollTo({
      left: index * carouselRef.current.offsetWidth,
      behavior: "smooth",
    });
  };

  // Calculate the number of slides based on your data
  const numberOfSlides = 2; // Assuming you have 2 cards (Dollar and Crypto rates)

  useEffect(() => {
    const handleScroll = () => {
      if (!isDragging) {
        const index = Math.round(
          carouselRef.current.scrollLeft / carouselRef.current.offsetWidth
        );
        setActiveIndex(index);
      }
    };
    carouselRef.current?.addEventListener("scroll", handleScroll);
    return () => {
      carouselRef.current?.removeEventListener("scroll", handleScroll);
    };
  }, [isDragging]);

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
      setCurrency1(selectedTransformedCurrencyItem);
      setCryptoBaseCurrency(selectedCryptoItem);
    } else if (activeCryptoRateType === "africa") {
      setCryptoActiveRateType("crypto");
      setCurrency1(selectedCryptoItem);
      setCryptoBaseCurrency(selectedTransformedCurrencyItem);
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
    }, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, [currencyInputAmount, refetchCurrencyRates]);

  const {
    data: cryptoRates,
    loading: isLoadingCryptoRates,
    error: cryptoError,
    refetch: refetchCryptoRates,
  } = useQuery(CURRENCY_RATES_CONVERTER, {
    variables: {
      input: {
        base_currency: cryptoBaseCurrency,
        currency: currency1,
        value: cryptoInputAmount,
      },
    },
  });

  //refetch to get currency rates for Crypto section
  useEffect(() => {
    //timeout interval
    const interval = setInterval(() => {
      refetchCryptoRates();
    }, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, [cryptoInputAmount, refetchCryptoRates]);

  //formatting currency rates to Number
  const formattedCurrencyRateValue = () => {
    return isLoadingCurrencyRates
      ? ""
      : currencyRates?.currencyRate?.data.value;
  };

  function getFormattedCryptoRateValue() {
    return isLoadingCryptoRates ? "" : cryptoRates?.currencyRate?.data.value;
  }

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
      }}
    >
      {toggleShow && (
        <Box
          sx={{
            position: "absolute",
            top: "-35px",
            right: "0px",
            cursor: "pointer",
            zIndex: 9999,
            "*": {
              color: theme.palette.secondary.main,
              fontSize: "20px",
              fontWeight: "bold",
            },
            button: {
              background: theme.palette.inputBackground.default,
              height: "30px",
              width: "30px",
            },
          }}
        >
          <IconButton onClick={toggleShow}>
            <CloseOutlinedIcon />
          </IconButton>
        </Box>
      )}

      <RatesCardContainer>
        <Box
          id="carousel-container"
          ref={carouselRef}
          sx={{
            display: "flex",
            flexDirection: "row !important",
            overflowY: "hidden",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
            "&::-webkit-scrollbar": {
              display: "none",
            },
            // height: "192px",
          }}
        >
          <RatesCard>
            <RateTitle>Today&apos;s Dollar Rates</RateTitle>
            <FlexRowItems
              sx={{
                justifyContent: "space-between",
                mt: "15px",
                p: "0 3px",
                width: "100%",
                alignItems:
                  Number(formattedCurrencyRateValue()).toFixed().length > 8
                    ? "center"
                    : "",
                transition: "all 0.5s ease-in-out",
                ".span": {
                  fontSize:
                    Number(formattedCurrencyRateValue()).toFixed().toString()
                      .length > 15
                      ? ""
                      : Number(formattedCurrencyRateValue())
                          .toFixed()
                          .toString().length > 8
                      ? "15px"
                      : "",
                },
              }}
            >
              <Box>
                <RateAmount
                  style={{
                    width: "100%",
                    fontSize:
                      Number(formattedCurrencyRateValue()).toFixed(2).toString()
                        .length > 15
                        ? ""
                        : Number(formattedCurrencyRateValue())
                            .toFixed(2)
                            .toString().length > 8
                        ? "22px"
                        : "",
                    fontFamily: "DM Sans",
                  }}
                >
                  <span className="span">{currency} </span>
                  {currencyInputAmount.trim() !== ""
                    ? (function () {
                        const formattedValue = Number(
                          formattedCurrencyRateValue()
                        ).toFixed(3);
                        return formattedValue.length > 15
                          ? Number(formattedValue).toExponential(2)
                          : formattedValue;
                      })()
                    : "0.00"}
                </RateAmount>
                <PercentageText>+3.43%</PercentageText>
              </Box>
              <Box className="graph">
                <img src="/ratesGraph.svg" />
              </Box>
              {/* <Box
              className="arrowUPDown"
              id="switcher-icon"
              onClick={handleSwitchDollarRates}
            >
              <IconButton sx={{ padding: "5px" }}>
                <img src="/arrowUpDown.svg" />
              </IconButton>
            </Box> */}
            </FlexRowItems>

            <RatesInput>
              <FormLabel>Amount</FormLabel>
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
                      : `1px solid ${theme.palette.inputBackground.default}`,
                  background: theme.palette.inputBackground.default,
                  fontFamily: "DM Sans",
                }}
              />
            </RatesInput>

            <Box
              className="rates-token-switcher"
              sx={{
                //row-reverse
                background: theme.palette.inputBackground.default,
                border: `1px solid ${theme.palette.inputBackground.default}`,
                flexDirection:
                  activeRateType === "dollar"
                    ? "row"
                    : "row-reverse !important",
              }}
            >
              <CurrencyAutocomplete
                selectedCurrencyItem={selectedDollar}
                setSelectedCurrencyItem={setSelectedDollar}
                selectData={transformedCurrenciesData()}
                id="usd"
              />
              <CurrencyAutocomplete
                selectedCurrencyItem={selectedTransformedCurrencyItem}
                setSelectedCurrencyItem={setSelectedTransformedCurrencyItem}
                selectData={transformedCurrenciesData()}
                id="other-currencies"
              />
            </Box>
          </RatesCard>
          <RatesCard>
            <RateTitle>Today&apos;s Crypto Rates</RateTitle>
            <FlexRowItems
              sx={{
                justifyContent: "space-between",
                mt: "15px",
                width: "100%",
              }}
            >
              <Box>
                <RateAmount
                  sx={{
                    fontSize:
                      Number(getFormattedCryptoRateValue())
                        .toFixed(2)
                        .toString().length > 15
                        ? ""
                        : Number(getFormattedCryptoRateValue())
                            .toFixed(2)
                            .toString().length > 8
                        ? ""
                        : "",
                  }}
                >
                  <span>{currency1} </span>
                  <>
                    {cryptoInputAmount.trim() !== "" ? (
                      <>
                        {(function () {
                          const formattedValue = getFormattedCryptoRateValue();
                          return lengthBeforeDecimal(formattedValue) > 10
                            ? Number(formattedValue).toExponential(2)
                            : numberWithCommas({
                                x: String(Number(formattedValue).toFixed()),
                                decimal: 20,
                              });
                        })()}
                      </>
                    ) : (
                      "0.00"
                    )}
                  </>
                </RateAmount>
                <PercentageText>+3.43%</PercentageText>
              </Box>
              <Box className="graph">
                <img src="/ratesGraph.svg" />
              </Box>
            </FlexRowItems>
            <RatesInput>
              <FormLabel>Amount</FormLabel>
              <input
                type="number"
                placeholder="1.00"
                value={cryptoInputAmount}
                onChange={(e) => setCryptoInputAmount(e.target.value)}
                style={{
                  border:
                    cryptoInputAmount.trim() !== "" &&
                    Number(cryptoInputAmount) <= 0
                      ? "1px solid red"
                      : "",
                  background: theme.palette.inputBackground.default,
                }}
              />
            </RatesInput>
            <Box
              className="rates-token-switcher"
              sx={{
                background: theme.palette.inputBackground.default,
                border: `1px solid ${theme.palette.inputBackground.default}`,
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
          </RatesCard>
        </Box>

        <CarouselButtons>
          {Array.from({ length: numberOfSlides }).map((_, index) => (
            <div key={index}>
              <IconButton sx={{ padding: "5px" }}>
                <div
                  className={activeIndex === index ? "dots" : "dots active"}
                  onClick={() => goToSlide(index)}
                />
              </IconButton>
            </div>
          ))}
        </CarouselButtons>
      </RatesCardContainer>
    </Box>
  );
};

export default RatesCardComponent;
