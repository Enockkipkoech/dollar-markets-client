import React from "react";
import { TextField, MenuItem } from "@mui/material";
import { styled } from "@mui/system";
import { Currency, usePriceContext } from "@/context/PriceContext";

const StyledTextField = styled(TextField)(({ theme }) => ({
  width: '90%',
  // border: "1px solid red",
  marginBottom: theme.spacing(2),
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      // borderColor: '#E0E0E0',
    },
    '&:hover fieldset': {
      borderColor: '#C4C4C4',
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
    },
  },
}));

function CurrencySelector() {
  const { 
    currency,
    setCurrency,
    loading,
    error
  } = usePriceContext();

  const currencies: Currency[] = [
    "AED", "AUD", "BRL", "CAD", "CHF", "CNY", "EUR", "GBP", "HKD", "INR",
    "JPY", "KES", "MXN", "NZD", "RUB", "SEK", "SGD", "THB", "USD", "ZAR"
  ];

  return (
    <StyledTextField
      select
      label="Currency"
      value={currency}
      onChange={(e) => setCurrency(e.target.value as Currency)}
      variant="outlined"
      disabled={loading}
      error={!!error}
      helperText={error || (loading ? "Loading currencies..." : "")}
    >
      {currencies.map((curr) => (
        <MenuItem key={curr} value={curr}>
          {curr}
        </MenuItem>
      ))}
    </StyledTextField>
  );
}

export default CurrencySelector;