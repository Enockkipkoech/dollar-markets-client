import { Box, styled } from "@mui/material";

export const CryptoSectionContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#010606",
  height: "auto",
  width: "100%",
});

export const CryptoSectionWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  margin: "0 auto",
  padding: "0 24px",
  width: "100%",
  height: "100%",
});

export const CryptoSectionTitle = styled(Box)({
  width: "100%",
  display: "flex",
  fontFamily: "DM Sans",
  fontWeight: 700,
  fontSize: "16px",
  color: "#F4F5F7",
  alignItems: "start",
  padding: "16px 0",
});

export const CardsWrapper = styled(Box)({
  display: "flex",
  overflowX: "auto",
  width: "100%",
  padding: "16px 0",
  '&::-webkit-scrollbar': {
    display: "none",
  },
});

export const CryptoSectionCard = styled(Box)({
  flex: "0 0 auto",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  width: "208px",
  height: "209px",
  backgroundColor: "#212126",
  borderRadius: "8px",
  marginRight: "16px",
  padding: "16px",
});

export const CWrapper = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-evenly",
  gap: "5px",
  width: "100%",
  height: "100%",
});

export const Grid1 = styled(Box)({
  width: "auto",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const Grid2 = styled(Box)({
  width: "auto",
  display: "flex",
  flexDirection: "column",
});

export const Grid3 = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  alignItems: "center",
  justifyContent: "center",
  h3: {
    fontFamily: "DM Sans",
    fontWeight: 700,
    fontSize: "14px",
    color: "#F4F5F7",
  },
  h4: {
    fontFamily: "DM Sans",
    fontWeight: 700,
    fontSize: "13.89px",
    color: "#26C99B",
  },
  p: {
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "12px",
    color: "#8E8E92",
  },
});
