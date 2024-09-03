import { Box, styled, Typography } from "@mui/material";
import { text } from "stream/consumers";

export const CardsContainer = styled(Box)(({}) => ({
  display: "flex",
  width: "100%",
  height: "auto",
  alignItems: "center",
  justifyContent: "center",
  background: "#131316",
  padding: "20px",
}));

export const CardsWrapper = styled(Box)(({}) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100%",
  alignItems: "center",
  justifyContent: "center",
  
}));

export const CardsTitle = styled(Box)(({}) => ({
  color: "#D6FC3E",
  fontSize: "24px",
  fontFamily: "DM Sans",
  fontWeight: 700,
  textAlign: "start",
  width: "100%",
}));

export const CardsTitle2 = styled(Box)(({}) => ({
  color: "#FFF",
  fontSize: "24px",
  fontFamily: "DM Sans",
  fontWeight: 400,
  textAlign: "start",
  width: "100%",
}));

export const CardGrid = styled(Box)(({}) => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100%",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "left",
  gap: "16px",
}));

export const Card = styled(Box)(({}) => ({
  height: "433px",
  width: "100%",
  padding: "18px 11px",
  borderRadius: "15px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
  textAlign: "start",
//   backgroundColor: "#1E1E1E",
  border: "0.2px solid #D6FC3E",
  h1: {
    color: "#D6FC3E",
    fontSize: "24px",
    fontFamily: "DM Sans",
    fontWeight: 500,
    textAlign: "start",
    width: "100%",
  },
  p: {
    color: "#F4F5F7",
    fontSize: "14px",
    fontFamily: "DM Sans",
    fontWeight: 400,
    textAlign: "start",
    width: "100%",
  }
}));
