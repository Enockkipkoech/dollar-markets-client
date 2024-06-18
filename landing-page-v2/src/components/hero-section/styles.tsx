import { Box, Button, styled } from "@mui/material";

export const HeroSectionComponent = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  padding: "20px",

  ".hero_section__title_box": {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    backgroundColor: "#131316",
    minHeight: "159px",
    fontFamily: "DM Sans",

    h1: {
      color: "#F4F5F7",
      fontSize: "18px",
      fontWeight: "700",
    },
    span: {
      display: "flex",
      color: "#F4F5F7",
      fontSize: "12px",
      lineHeight: "18px",
      marginTop: "10px",
      width: "90%",
    },
  },
  ".join_to_earn__box": {
    display: "flex",
    flexDirection: "column",
    marginTop: "20px",
    ".header": {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      h1: {
        color: "#F4F5F7",
        fontSize: "12px",
        fontWeight: "400",
        marginLeft: "-8px",
      },
      span: {
        color: "#D6FC3E",
      },
    },
    ".buttons_box": {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: "20px",
      width: "100%",
    },
  },
}));

export const SignUpButton = styled(Button)(() => ({
  textTransform: "none",
  width: "48%",
  borderRadius: "25px",
  color: "#F4F5F7",
  fontSize: "16px",
  fontWeight: "400",
  fontFamily: "DM Sans",
  border: "1px solid #38393D",
  ":hover": {
    backgroundColor: "inherit",
  },
}));

export const LoginButton = styled(Button)(() => ({
  textTransform: "none",
  width: "48%",
  borderRadius: "25px",
  color: "#000",
  border: "1px solid #D6FC3E",
  fontSize: "16px",
  fontWeight: "400",
  fontFamily: "DM Sans",
  backgroundColor: "#D6FC3E",
  ":hover": {
    backgroundColor: "#D6FC3E",
  },
}));
