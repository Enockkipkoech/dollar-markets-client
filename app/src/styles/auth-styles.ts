import { Box, styled, Typography } from "@mui/material";

export const StaterContainer = styled(Box)(() => ({
  display: "flex",
}));

export const StaterTitle = styled(Typography)(() => ({
  fontSize: "16px",
  fontWeight: 400,
  fontFamily: "DM Sans",
}));

export const StaterTag = styled(Typography)(() => ({
  fontSize: "12px",
  fontWeight: 400,
  fontFamily: "DM Sans",
  color: "#575B66",
  marginTop: "10px",
}));
