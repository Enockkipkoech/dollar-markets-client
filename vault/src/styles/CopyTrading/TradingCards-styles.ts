import { Box, styled, Typography } from "@mui/material";

export const TradingCardsContainer = styled(Box)(() => ({
  display: "flex",
}));

export const TradingCardsWrapper = styled(Box)(() => ({
  display: "flex",
  width: "100%",
}));

export const CardsSection = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  justifyContent: "space-betweeen",
}));

export const Cardsection = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  background: "#18181C",
  borderRadius: "10px",
  padding: "2rem",
  width: "31%",
  height: "200px",
  gap: "1.2rem",
}));

export const CardTitle = styled(Typography)(() => ({
  color: "#fff",
  fontFamily: "DM Sans",
  fontWeight: 500,
  fontSize: "16px",
}));

export const CardContents = styled(Box)(() => ({
  display: "flex",
  justifyContent: " space-between",
}));

export const CardData = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "5px",
}));

export const CardValue = styled(Box)(() => ({
  display: "flex",
  fontFamily: "DM Sans",
  fontSize: "30px",
  fontWeight: 500,
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
}));

export const CardPercentage = styled(Typography)(() => ({
  display: "flex",
  color: "#6C7293",
  fontWeight: 400,
  fontFamily: "DM Sans",
  fontSize: "15px",
  lineHeight: "18px",
}));

export const IconCard = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#FFCB6626",
  borderRadius: "10px",
  height: "50px",
  width: "50px",
  // marginRight: "2rem"
}));
