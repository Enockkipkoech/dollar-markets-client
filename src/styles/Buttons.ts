import { Button, styled } from "@mui/material";

export const BlueButton = styled(Button)({
  margin: "auto",
  marginTop: "2px",
  backgroundColor: "#0063F5",
  color: "white",
  borderRadius: "10px",
  textTransform: "capitalize",
  fontSize: "12px",
  fontWeight: "400",
});

export const WhiteButton = styled(Button)({
  background: "#fff",
  color: "#0063F5",
  fontSize: "12px",
  fontWeight: 500,
  lineHeight: "14.06px",
  textTransform: "capitalize",
});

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
