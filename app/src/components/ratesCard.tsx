import React from "react";
import { FlexRowItems } from "@/styles/account-styles";
import { RatesCard, RatesCardContainer } from "@/styles/pwaHome.styles";
import { Box } from "@mui/material";
import CurrencyAutocomplete from "./currencySelectOptions";

const RatesCardComponent = () => {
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
          <Box className="arrowUPDown">
            <img src="/arrowUpDown.svg" />
          </Box>
        </FlexRowItems>
        <Box className="rates-token-switcher">
          <CurrencyAutocomplete />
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
            <span>KES</span>132.34
          </h2>
          <Box className="arrowUPDown">
            <img src="/arrowUpDown.svg" />
          </Box>
        </FlexRowItems>
        <Box className="rates-token-switcher"></Box>
      </RatesCard>
    </RatesCardContainer>
  );
};

export default RatesCardComponent;
