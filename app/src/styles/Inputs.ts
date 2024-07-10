import { TextField, styled } from "@mui/material";

export const PhoneInput = styled(TextField)({
  borderRadius: "10px",
  backgroundColor: "#fff",
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#DCD9CE",
    },
    "&:hover fieldset": {
      borderColor: "#F5F5F5",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#F5F5F5",
    },
  },
  "& .MuiOutlinedInput-input": {
    padding: "15px",
  },
});

export const CharacterInput = styled("input")({
  border: "1px solid #232329",
  padding: "5px",
  textAlign: "center",
  outline: "none",
  width: "15%",
  height: "48px",
  borderRadius: "10px",
  color: "#969ba6",
  background: "#232329",
  "&:focus": {
    borderColor: "#575B66",
  },
  //styles to remove the spinner buttons
  "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
    "-webkit-appearance": "none",
    margin: 0,
  },
  "&": {
    "-moz-appearance": "textfield",
  },
});

export const Container = styled("div")({
  display: "flex",
  width: "92%",
  margin: "auto",
  justifyContent: "space-between",
});
