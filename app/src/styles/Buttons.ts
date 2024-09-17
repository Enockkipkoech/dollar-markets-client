import { Button, styled } from "@mui/material";

export const BlueButton = styled(Button)(({ theme }) => ({
  // maxWidth: "370px", // Do we need this really make sure to take care of all buttons
  width: "100%",
  margin: "auto",
  marginTop: "20px",
  backgroundColor: theme.palette.secondary.main,
  color: theme.palette.inputBackground.default,
  borderRadius: "10px",
  textTransform: "capitalize",
  fontSize: "14px",
  fontWeight: "600",
  cursor: "pointer",
  height: "45px",
  ":hover": {
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.inputBackground.default,
  },
  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));

export const WhiteButton = styled(Button)(({ theme }) => ({
  background: theme.palette.secondary.main,
  color: theme.palette.inputBackground.default,
  fontSize: "12px",
  fontWeight: 500,
  lineHeight: "14.06px",
  textTransform: "capitalize",
  fontFamily: "DM Sans",
}));

export const RedButton = styled(Button)(() => ({
  width: "100%",
  borderRadius: "10px",
  textTransform: "none",
  height: "50px",
  fontWeight: "400",
  fontFamily: "Inter",
  fontSize: "14px",
  background: "#E73F3F",
  color: "#FFFFFF",

  ":hover": {
    background: "#E73F3F",
  },
}));
