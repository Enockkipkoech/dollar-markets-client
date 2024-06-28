import { Box, Button, styled } from "@mui/material";

export const InstallSectionContainer = styled(Box)({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  width: "100%",
  padding: "20px",
  backgroundColor: "#212126",
});

export const InstallSectionWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  width: "100%",
});

export const InstallBody = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  width: "100%",
});

export const BodyTitle = styled(Box)({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "250px",
  justifyContent: "center",
  alignItems: "center",
  gap: "12px",
    h1: {
        fontFamily: "DM Sans",
        fontSize: "32px",
        fontWeight: "700",
        color: "#FFFFFF",
    },
    span: {
        fontFamily: "DM Sans",
        fontSize: "32px",
        fontWeight: "700",
        color: "#D6FC3E",

    
    },
    p: {
        fontFamily: "DM Sans",
        fontSize: "16px",
        fontWeight: "700",
        color: "#FFFFFF",
        textAlign: "center",
    },
});

export const InstallBtn = styled(Button)(() => ({
  textTransform: "none",
  width: "90%",
  height: "48px",
  backgroundColor: "#D6FC3E",
  color: "#000000",
  position: "absolute",
  bottom: "20px",
  borderRadius: "25px",
  fontFamily: "DM Sans",
  fontWeight: "400",
  fontSize: "16px",
  cursor: "pointer",
  ":hover": {
    backgroundColor: "#D6FC3E",
    color: "#000000",
  },
}));
