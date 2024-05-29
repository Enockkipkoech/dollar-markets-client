import React, { useState } from "react";
import { Select, MenuItem, styled } from "@mui/material";

const CurrencySelect = ({
  selectData,
  id,
}: {
  selectData: any;
  id: string;
}) => {
  const [currency, setCurrency] = useState(selectData[0].code);

  const handleChange = (event) => {
    setCurrency(event.target.value);
  };

  return (
    <SelectItems id={id} value={currency} onChange={handleChange}>
      {selectData.map((option) => (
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
