import React from "react";
import { styled } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& label.Mui-focused": {
    color: "#A0AAB4",
  },
  "& .MuiInput-underline:after": {
    borderBottomColor: "#B2BAC2",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#E0E3E7",
    },
    "&:hover fieldset": {
      borderColor: "#DCD9CE",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#DCD9CE",
    },
  },
  ".MuiInputBase-root": {
    backgroundColor: "#fff",
    borderRadius: "10px",
    color: "#000",
  },
  // remove the spinner buttons
  '& input[type="number"]::-webkit-outer-spin-button, & input[type="number"]::-webkit-inner-spin-button':
    {
      "-webkit-appearance": "none",
      margin: 0,
    },
  '& input[type="number"]': {
    "-moz-appearance": "textfield",
  },
}));

export const CustomTextField = ({ ...props }: TextFieldProps) => {
  return <StyledTextField {...props} />;
};
