import React from "react";
import { Box, styled, SxProps, Theme } from "@mui/material";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

interface PhoneNumberProps {
  value: string;
  onChange: (phone: string) => void;
  placeholder?: string;
  error?: boolean;
  sx?: SxProps<Theme>;
  disabled?: boolean;
}

const StyledPhoneInput = styled(PhoneInput)<{ error?: boolean }>(
  ({ error }) => ({
    width: "auto",
    borderRadius: "3px",
    "& .react-international-phone-input": {
      backgroundColor: "#1E1E24 !important",
      color: "#fff",
      width: "100%",
      padding: "27px 10px",
      border: "none"
    },
    "& .react-international-phone-input-container": {
      backgroundColor: "#1E1E24 !important",
      borderRadius: "3px",
      padding: "5px",
      border: error ? "2px solid red" : "none",
    },
    "& .react-international-phone-country-selector-button": {
      backgroundColor: "#1E1E24 !important",
      padding: "27px 10px",
      border: "none"
    },
    "& .react-international-phone-country-selector": {
      backgroundColor: "#333 !important",
      color: "#fff !important",
    },
    "& .react-international-phone-country-selector-dropdown": {
      backgroundColor: "#333 !important",
      color: "#fff !important",
      border: "none"
    },
    "& .react-international-phone-input-container:focus-within": {
      border: "1px solid #D6FC3E", 
    },
  })
);

const PhoneNumber: React.FC<PhoneNumberProps> = ({
  value,
  onChange,
  placeholder,
  error = false,
  sx={},
}) => {
  return (
    <Box sx={{ width: "100%", ...sx }}>
      <StyledPhoneInput
        defaultCountry="ke"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        error={error}
      />
    </Box>
  );
};

export default PhoneNumber;
