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
  display: "grid",
  gap: "1rem",
  gridTemplateColumns: "1fr 1fr",
}));

export const MoneyBox = styled(Box)((theme) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#18181C",
  borderRadius: "8px",
  flexDirection: "column",
  padding: "2.5rem",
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
  fontSize: "calc(0.625rem + ((1vw - 7.68px) * 0.1736))",
}));
