import React from "react";
import { Select, MenuItem, InputLabel, FormControl } from "@mui/material";
import { styled } from "@mui/system";
import { Currency, usePriceContext } from "@/context/PriceContext";

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  minWidth: "90%",
}));

const StyledSelect = styled(Select)(({ theme }) => ({
  "& .MuiSelect-select": {
    borderRadius: "4px",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    // borderColor: "#ECECEC",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#C4C4C4",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: theme.palette.primary.main,
  },
}));

const StyledMenuItem = styled(MenuItem)({
  color: "#000",
  fontWeight: 600,
  backgroundColor: "#fff",
});

function CurrencySelector() {
  const { currency, setCurrency } = usePriceContext();

  const currencies = [
    "AED",
    "AUD",
    "BRL",
    "CAD",
    "CHF",
    "CNY",
    "EUR",
    "GBP",
    "HKD",
    "INR",
    "JPY",
    "KSh",
    "MXN",
    "NZD",
    "RUB",
    "SEK",
    "SGD",
    "THB",
    "USD",
    "ZAR",
  ].sort();

  return (
    <StyledFormControl variant="outlined">
      <InputLabel htmlFor="currency-select">Currency</InputLabel>
      <StyledSelect
        labelId="currency-select-label"
        id="currency-select"
        value={currency}
        onChange={(e) => setCurrency(e.target.value as Currency)}
        label="Currency"
      >
        {currencies.map((curr) => (
          <StyledMenuItem key={curr} value={curr}>
            {curr}
          </StyledMenuItem>
        ))}
      </StyledSelect>
    </StyledFormControl>
  );
}

export default CurrencySelector;
