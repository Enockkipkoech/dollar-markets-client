import React, { useState } from "react";
import { FlexRowItems } from "@/styles/account-styles";
import { RatesCard, RatesCardContainer } from "@/styles/pwaHome.styles";
import { Box } from "@mui/material";
import CurrencyAutocomplete from "./currencySelectOptions";

const currencies = [{ code: "USD", label: "USD", image: "/usd-flag.png" }];

const africaCurrencies = [{ code: "KES", label: "KES", image: "/ke-flag.png" }];

const cryptoData = [{ code: "BTC", label: "BTC", image: "/BTC.png" }];

const RatesCardComponent = () => {
  const [activeRateType, setActiveRateType] = useState("dollar");
  const [activeCryptoRateType, setCryptoActiveRateType] = useState("crypto");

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
  return (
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
          <Box
            className="arrowUPDown"
            id="switcher-icon"
            onClick={handleSwitchDollarRates}
          >
            <img src="/arrowUpDown.svg" />
          </Box>
        </FlexRowItems>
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
      </RatesCard>
    </RatesCardContainer>
  );
};

export default RatesCardComponent;
