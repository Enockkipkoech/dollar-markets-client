import { Typography, styled } from "@mui/material";

export const MainTypo = styled(Typography)({
  fotSize: "28px",
  fontWeight: "700",
  textAlign: "center",
  width: "100%",
  color: "#ffff",
  fontFamily:"Inter",
});
export const MiniTypo = styled(Typography)({
  fontSize: "18px",
  fontWeight: "400",
  textAlign: "center",
  width: "100%",
  color: "#fff",
  maxWidth: "90%",
  margin: "auto",
});

export const CardWhiteTypo = styled(Typography)({
  fontSize: "12px",
  fontWeight: 500,
  color: "#fff",
  fontFamily: "DM Sans",
  lineHeight: "14.06px",
});

export const BigWhiteTypo = styled(Typography)({
  fontSize: "18px",
  fontWeight: 600,
  color: "#fff",
  fontFamily: "DM Sans",
  lineHeight: "21.09px",
});

export const BlackTypo = styled(Typography)({
  fontSize: "12px",
  fontWeight: 400,
  color: "#fff",
  fontFamily: "Montserrat",
  lineHeight: "14.06px",
});

export const GreyTypo = styled(Typography)({
  fontSize: "10px",
  fontWeight: 400,
  color: "#fff",
  fontFamily: "Montserrat",
  lineHeight: "11.72px",
});

export const BoldTypo = styled(Typography)({
  fontSize: "22px",
  fontWeight: 700,
  color: "#fff",
  fontFamily: "Roboto",
  lineHeight: "30.26px",
});



export const RateAmount = styled(Typography)(({theme}) => ({
  color: theme.palette.primary.main
}))
export const RateTitle = styled(Typography)(({theme}) => ({
  color: theme.palette.primary.main,
  width:"100%",
  fontFamily: "DM Sans"
}))
export const FormLabel = styled(Typography)(({theme}) => ({
  color: theme.palette.primary.main,
  width:"100%",
  fontFamily: "DM Sans"
}))
export const PercentageText = styled(Typography)(({theme}) => ({
  color: theme.palette.success.main,
  width:"100%",
  fontFamily: "DM Sans"
}))