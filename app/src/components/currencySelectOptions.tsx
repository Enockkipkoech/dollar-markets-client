import React, { useState } from "react";
import { Select, MenuItem, styled } from "@mui/material";
interface CurrencySelectProps {
  selectData: any;
  id: string;
  selectedCurrencyItem: any;
  setSelectedCurrencyItem: any;
  styles?: any;
}

const CurrencySelect: React.FC<CurrencySelectProps> = ({
  selectData,
  id,
  selectedCurrencyItem,
  setSelectedCurrencyItem,
  styles,
}) => {
  const handleChange = (event) => {
    setSelectedCurrencyItem(event.target.value);
  };

  return (
    <SelectItems id={id} value={selectedCurrencyItem} onChange={handleChange} style={styles}>
      {selectData.map((option, index) => (
        <MenuItem key={option.index} value={option.code}>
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
  // minWidth: "64px",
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
      display: "flex",
      position: "relative",
      marginLeft: "10px",
    },
  },
  img: {
    width: "22px",
    height: "22px",
    borderRadius: "50%",
  },
});
