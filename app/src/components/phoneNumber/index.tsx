import React from "react";
import { Box, styled } from "@mui/material";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

interface PhoneNumberProps {
  value: string;
  onChange: (phone: string) => void;
  placeholder?: string;
  error?: boolean; // error is optional
}

const StyledPhoneInput = styled(PhoneInput)<{ error?: boolean }>(
  ({ error }) => ({
    width: "100%",
    background: error ? "#ff0000" : "#1e1e24 !important", // Ensure the background color is applied
    borderRadius: "3px",
    padding: "10px",
    "& input": {
      color: "#000 !important", // Ensure text color is applied
      fontFamily: "DM Sans, sans-serif !important",
    },
    "& input::placeholder": {
      color: "#888888 !important", // Ensure placeholder color is applied
    },
    "& .react-international-phone__input": {
      backgroundColor: "#000 !important", // Inherit the custom background color
    },
    border: "1px solid red",
  })
);

const PhoneNumber: React.FC<PhoneNumberProps> = ({
  value,
  onChange,
  placeholder,
  error = false, // Default value if error is not provided
}) => {
  return (
    <Box sx={{ width: "100%" }}>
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
