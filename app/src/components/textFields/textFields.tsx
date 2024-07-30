import React from "react";
import { styled } from "@mui/material/styles";
import TextField, { TextFieldProps } from "@mui/material/TextField";

const StyledTextField = styled(TextField)(({ theme }) => ({
  "& label.Mui-focused": {
    color: "#b4a0a0",
  },
  "& .MuiInput-underline:after": {
    borderBottomColor: "#B2BAC2",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: theme.palette.inputFieldBackground.default,
    },
    "&:hover fieldset": {
      borderColor: "#575B66",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#575B66",
    },
  },
  ".MuiInputBase-root": {
    backgroundColor: theme.palette.inputFieldBackground.default,
    borderRadius: "10px",
    color: "#969ba6",
    fontSize: "14px",
  },
  ".MuiInputBase-input::placeholder": {
    color: "#575B66",
    opacity: 1,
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

   // Add WebKit autofill styles
   '& .MuiInputBase-input:-webkit-autofill': {
    '-webkit-box-shadow': '0 0 0 100px #266798 inset', // Changes autofill background to match your design
    '-webkit-text-fill-color': '#fff', // Changes autofill text color to white
    'caret-color': '#fff', // Changes caret color to white
  }
}));

export const CustomTextField = ({ ...props }: TextFieldProps) => {
  return <StyledTextField {...props} />;
};
