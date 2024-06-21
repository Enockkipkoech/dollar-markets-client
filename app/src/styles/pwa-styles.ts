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

export const CurrencyCards = styled(Box)(({ theme }) => ({
  display: "flex",
  overflow: "auto",
  width: "100%",
  gap: "1rem",
  "&::-webkit-scrollbar": {
    display:"none"
  },
  "&::-webkit-scrollbar-thumb": {
    display:"none"
  },
  "&::-webkit-scrollbar-track": {
    display:"none"
  },
}));

export const CurrencyCard = styled(Box)(({theme}) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  border: `1px solid ${theme.palette.growMoneyBorder.default}`,
  background: theme.palette.growMoneyBg.default,
  borderRadius: "10px",
  minWidth: "200px",
  padding: "15px",
}));

export const CurrencyTitle = styled(Box)(() => ({
  display: "flex",
  fontFamily: "Montserrat",
  paddingBottom: "10px",
  fontSize: "18px",
  fontWeight: "600",
}));

export const RateTitle = styled(Typography)(() => ({
  fontFamily: "Montserrat",
  fontWeight: "600",
  fontSize: "16px",
}));

export const RateValue = styled(Typography)(() => ({
  fontFamily: "Montserrat",
  fontWeight: "500",
  fontSize: "11px",
  color: "#707070",
  paddingLeft: "5px",
}));

export const MoneyCard = styled(Box)(({theme}) => ({
  display: "flex",
  borderRadius: "10px",
  padding: "10px",
  background: theme.palette.growMoneyBg.default,  
  border: `1px solid ${theme.palette.growMoneyBorder.default}`,
  gap: "1rem",
  // minWidth: "375px",
  width: "auto",
  height: "155px",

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
