import { Box, Typography, styled } from "@mui/material";

export const CurrencyContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  gap: "1rem",
}));

export const CurrencyBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  width: "100%",
}));

export const CurrencyCard = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  border: "1px solid gray",
  borderRadius: "10px",
  width: "180px",
  padding: "15px",
}));

export const CurrencyTitle = styled(Box)(() => ({
  display: "flex",
  fontFamily: "Montserrat",
  paddingBottom: "10px",
  fontSize: "18px",
  fontWeight: "600",
}));

export const CurrencyCards = styled(Box)(({ theme }) => ({
  display: "flex",
  overflow: "auto",
  width: "100%",
  gap: "1rem",
  "&::-webkit-scrollbar": {
    width: "2px",
    height: "1px",
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: theme.palette.grey[100],
    borderRadius: "1px",
  },
  "&::-webkit-scrollbar-track": {
    backgroundColor: theme.palette.grey[100],
  },
}));

export const RateTitle = styled(Typography)(() => ({
  fontFamily: "Montserrat", //Graphik
  fontWeight: "600",
  fontSize: "14px",
  paddingTop: "15px",
}));

export const RateValue = styled(Typography)(() => ({
  fontFamily: "Montserrat", //Graphik
  fontWeight: "600",
  fontSize: "2rem",
  color: "#3F845F",
}));

export const MoneyCard = styled(Box)(() => ({
  display: "flex",
  borderRadius: "10px",
  padding: "15px",
  background: "#fff",
  width: "40rem",
  gap: "1rem",
}));

export const ProfileCard = styled(Box)(() => ({
  display: "flex",
}));

export const MoneyTitle = styled(Typography)(() => ({
  fontFamily: "Montserrat",
  fontWeight: "700",
  fontSize: "14px",
}));

export const MoneySubTitle = styled(Typography)(() => ({
  fontFamily: "Montserrat",
  fontWeight: "400",
  fontSize: "11px",
}));
