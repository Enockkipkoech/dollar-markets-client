import { Box, styled, Typography } from "@mui/material";

export const MoneyContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "14px",
}));

export const MoneyTopic = styled(Box)(() => ({
  fontFamily: "DM Sans",
  fontWeight: 400,
  fontSize: "18px",
  display: "flex",
  alignItems: "center",
  gap: "10px",
}));

export const MoneyBoxCards = styled(Box)(() => ({
  display: "flex",
  flexWrap: "wrap",
  gap: "1rem",
  width: "100%",
}));

export const MoneyBox = styled(Box)(() => ({
  display: "flex",
  jusifyContent: "center",
  alignItems: "center",
  background: "#18181C",
  borderRadius: "8px",
  flexDirection: "column",
  padding: "2.5rem",
  //   width: "180px",
  flex: "1 1 calc(50% - 1rem)", // Adjust the width of each card to take 50% minus the gap
  minWidth: "calc(50% - 1rem)",
  gap: "10px",
  cursor: "pointer",
}));

export const IconWrapper = styled(Box)(() => ({
  borderRadius: "10px",
  background: "#37415133",
  height: "48px",
  width: "48px",
  padding: "12px",
}));

export const TextWrapper = styled(Typography)(() => ({
  color: "#F9FAFB",
  fontWeight: 700,
  fontFamily: "DM Sans",
  fontSize: "12px",
}));
