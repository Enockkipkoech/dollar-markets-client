import { Box, Button, styled } from "@mui/material";

export const HeroSectionComponent = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  padding: "20px",
  backgroundColor: "#131316",

  ".hero_content": {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  ".hero_text": {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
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
      width: "100%",
      fontWeight: "400",
    },
  },
  ".hero_image": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    img: {
      maxWidth: "100%",
      height: "auto",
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

export const CardGrid = styled(Box)(() => ({
  display: "flex",
  width: "190px",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "20px",
}));

export const CWrapper = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  height: "auto",
}));

export const ICover = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "25%",
  height: "auto",
  gap: "10px",
  color: "#fff",

  h2: {
    fontSize: "8px",
    margin: "0",
    textAlign: "center",
    fontFamily: "DM Sans",
    fontWeight: 700,
    color: "var(--Color-Grey-50, #F9FAFB)",
    height: "34px",
  },
}));

export const IBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "48px",
  height: "42px",
  borderRadius: "6px",
  flexGrow: 1,
  background: "rgba(55, 65, 81, 0.20)",
}));

export const NewImage = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  height: "100%",
  alignItems: "center",
  justifyContent: "center",

}));

export const WImage = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  height: "100%",
  alignItems: "center",
  justifyContent: "center",
}));