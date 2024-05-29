import React, { useState } from "react";
import {
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  styled,
} from "@mui/material";

const CurrencySelect = () => {
  const [currency, setCurrency] = useState("USD");
  const currencies = [
    { code: "USD", label: "USD", image: "/usd-flag.png" },
    { code: "KES", label: "KES", image: "/ke-flag.png" },
    // Add more currencies as needed
  ];

  const handleChange = (event) => {
    setCurrency(event.target.value);
  };

  return (
    <SelectItems id="currency-select" value={currency} onChange={handleChange}>
      {currencies.map((option) => (
        <MenuItem key={option.code} value={option.code}>
          <img
            src={option.image}
            alt={option.code}
            style={{ width: 24, marginRight: 10 }}
          />
          {option.label}
        </MenuItem>
      ))}
    </SelectItems>
  );
};

export default CurrencySelect;

const SelectItems = styled(Select)({
  minWidth: "64px",
  borderRadius: "4px ",
  height: "32px",
  padding: "4px 10px",
  "&.MuiInputBase-root": {
    "& fieldset": {
      // borderColor: "#E8EDF2",
      border: "none",
    },
    "&:hover fieldset": {
      // borderColor: "#EFBA14",
      border: "none",
    },
    "&.Mui-focused fieldset": {
      // borderColor: "#EFBA14",
      border: "none",
    },
    "& .MuiOutlinedInput-input": {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "0 !important",
    },
    "& .MuiSelect-icon": {
      // display: "none",
    },
  },
});
