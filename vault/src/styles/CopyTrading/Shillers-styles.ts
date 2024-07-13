import { Box, styled, Typography } from "@mui/material";

export const ShillerContainer = styled(Box)(() => ({
  display: "flex",
  width: "100%",
}));

export const ShillerWrapper = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  width: "100%",
  gap: "4rem",
}));

export const ShillerContent = styled(Box)(() => ({
  display: "flex",
  background: "#18181C",
  padding: "2rem",
  borderRadius: "8px",
  width: "100%",
  maxWidth: "470px",
  flexDirection: "column",
  flex: 1,
  gap: "1.5rem",
}));

export const ShillerTitle = styled(Typography)(() => ({
  color: "#fff",
  fontFamily: "DM Sans",
  fontWeight: 500,
  fontSize: "18px",
}));

export const ShillerCard = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
}));

export const ShillerData = styled(Box)(() => ({
  display: "flex",
  gap: "1rem",
}));

export const ShillerTrader = styled(Typography)(() => ({
  fontFamily: "DM Sans",
  fontWeight: 400,
  fontSize: "14px",
}));

export const ShillerName = styled(Typography)(() => ({
  fontFamily: "DM Sans",
  fontWeight: 500,
  fontSize: "15px",
}));

export const ShillerType = styled(ShillerName)(() => ({
  color: "#6C7293",
  fontWeight: 400,
  fontSize: "14px",
}));

export const ShillerTable = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  background: "#18181C",
  padding: "2rem",
  flex: 2,
  gap: "2rem",
  borderRadius: "8px",
  height: "50vh"
}));

export const ShillerTableContent = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
}));

export const TableTitle = styled(Typography)(() => ({
  fontFamily: "DM Sans",
  fontWeight: "500",
  fontSize: "18px",
}));
export const TableBtn = styled(Box)(() => ({
  display: "flex",
  background: "#232329",
  borderRadius: "4px",
  padding: "10px 18px",
  fontFamily: "DM Sans",
  fontSize: "18px",
  fontWeight: 400,
  cursor: "pointer",
}));
