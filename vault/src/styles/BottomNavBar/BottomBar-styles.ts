import { Box, styled, Typography } from "@mui/material";

export const BottomNavbarContainer = styled(Box)(() => ({
  background: "#18181C",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "1.2rem"
}));

export const BottomText = styled(Typography)(() => ({
  fontFamily: "DM Sans",
  color: "#6C7293",
  fontSize: "13.2px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
}));
