import { Box, Button, styled } from "@mui/material";

export const NavbarComponent = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  // justifyContent: "space-between",
  // alignItems: "center",
  padding: "20px",
  background: "#000",
  gap: "20px",
}));

export const NavbarLogo = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  color: "#fff",

  "& .text-box": {
    display: "flex",
    flexDirection: "column",
    fontFamily: "DM Sans",

    h1: {
      fontSize: "14px",
      fontWeight: "700",
    },
    span: {
      fontSize: "10px",
      fontWeight: "400",
    },
  },
}));

export const OpenButton = styled(Button)(() => ({
  textTransform: "none",
  fontSize: "14px",
  fontWeight: "400",
  color: "#000",
  fontFamily: "DM Sans",
  borderRadius: "16px",
  width: "72px",
  background: "#D6FC3E",

  ":hover": {
    background: "#D6FC3E",
    color: "#000",
  },
}));

export const SharedNavWrapper = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
  background: "#000",
  width: "100%",
}));
