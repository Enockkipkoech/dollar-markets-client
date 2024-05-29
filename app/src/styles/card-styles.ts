import { Box, Typography, styled } from "@mui/material";

export const CardOptionContainer = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100%",
  marginTop: "4rem",
  fontFamily: "Montserrat",
}));

export const CardWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  width: "90%",
  padding: "2rem 1rem",
  background: "#fff",
  boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
  borderRadius: "10px",
}));

export const CardTitle = styled(Box)(() => ({
  fontSize: "1.5rem",
  fontWeight: "700",
  color: "#000",
  fontFamily: "Montserrat",
  alignSelf: "flex-start",
  paddingBottom: "10px",
}));

export const CardHead = styled(Typography)(() => ({
  display: "flex",
  fontFamily: "Montserrat",
  fontSize: "16px",
  fontWeight: "600",
}));

export const CardConstants = styled(Box)(() => ({
  display: "flex",
  gap: "1rem",
  maxWidth: "45ch",
  width: "100%",
  paddingTop: "1rem",
}));

export const CardLogos = styled(Box)(() => ({
  display: "flex",
  gap: "1rem",
  width: "100%",
  justifyContent: "center",
  alignItems: "center",
  padding: "1rem",
}));
