import React from "react";
import { Box, TextField, Typography, SxProps, Theme } from "@mui/material";

interface AmountInputProps {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: boolean;
  selectedCurrency?: string;
  sx?: SxProps<Theme>;
}

const AmountInput: React.FC<AmountInputProps> = ({
  value,
  onChange,
  placeholder = "0.00",
  error = false,
  selectedCurrency = "USD",
  sx = {},
}) => {
  return (
    <Box>
      <Typography
        variant="body2"
        sx={{
          fontFamily: "DM Sans",
          fontWeight: 400,
          color: "#575B66",
          marginBottom: "8px",
        }}
      >
        Amount ({selectedCurrency})
      </Typography>
      <TextField
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        type="number"
        error={error}
        sx={{
          width: "100%",
          background: error ? "#1E1E24" : "transparent",
          borderRadius: "3px",
          "& .MuiInputBase-root": {
            color: "#FFFFFF",
            fontFamily: "DM Sans",
          },
          "& .MuiInputBase-input::placeholder": {
            color: "#575B66",
          },
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: error ? "#ff0000" : "#575B66",
              border: "none",
            },
            "&:hover fieldset": {
              borderColor: error ? "#ff0000" : "#888888",
            },
            "&.Mui-focused fieldset": {
              border: "1px solid #D6FC3E",
            },
          },
          ...sx,
        }}
      />
    </Box>
  );
};

export default AmountInput;
