import { Box, styled } from "@mui/material";

export const VContainer = styled(Box)({
    position: "relative",
  display: "flex",
  width: "100%",
  height: "100vh",
  backgroundColor: "#131316",
  alignItems: "center",
  justifyContent: "center",
});

export const VWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "space-evenly",
  width: "auto",
  height: "100vh",
});

export const VLogo = styled(Box)({
  display: "flex",
  width: "82px",
  height: "82px",
  backgroundImage: "url('/logo.svg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  marginBottom: "20px",
});

export const VContent = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  
});

export const CurrencyBox = styled(Box)({
  display: "flex",
  gap: "10px",
  alignItems: "center",
  justifyContent: "center",
});

export const PriceBox = styled(Box)({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: "5px",
});

export const LearnMoreButton = styled(Box)({
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  justifyContent: "center",
  cursor: "pointer",
  gap: "10px",
  marginTop : "30px",
  "&:hover": {
    opacity: 0.8,
  },
});
