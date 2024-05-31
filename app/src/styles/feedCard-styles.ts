import { Box, styled } from "@mui/material";
import { CurrencyCards } from "./pwa-styles";

export const FeedContainer = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  height: "100%",
  justifyContent: "center",
  alignItems: "center",
}));

export const FeedWrapper = styled(Box)(() => ({
  display: "flex",
  margin: "0 2rem",
  width: "100%",
  height: "100%",
}));

export const FeedCards = styled(CurrencyCards)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  flexWrap: "wrap",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
}));
