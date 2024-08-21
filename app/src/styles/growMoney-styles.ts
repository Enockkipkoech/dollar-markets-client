import { Box, styled, Typography } from "@mui/material";

export const MoneyContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  // gap: '14px',
  paddingBottom: "20px",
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
  height: "55px",
  width: "55px",
  padding: "12px",
}));

export const TextWrapper = styled(Typography)(() => ({
  color: "#F9FAFB",
  fontWeight: 700,
  fontFamily: "DM Sans",
  fontSize: "calc(0.625rem + ((1vw - 7.68px) * 0.1736))",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
}));

export const CoinsCard = styled(Box)(() => ({
  minWidth: "198px",
  height: "114px",
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  padding: "8px",
  borderRadius: "8px",
  background: "#18181C",
  cursor: "pointer",
  ".title": {
    fontFamily: "Inter",
    fontWeight: 600,
    fontSize: "16px",
    color: "#FFFFFF",
  },
  ".coin": {
    fontFamily: "Inter",
    fontWeight: 500,
    fontSize: "14px",
    color: "#D6D7D8",
  },
  ".dollar": {
    fontFamily: "DM Sans",
    fontWeight: 700,
    fontSize: "16px",
    color: "#FFFFFF",
  },
  ".change": {
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "12px",
    color: "#40BF6A",
  },
}));

export const ReturnsCard = styled(Box)(() => ({
  width: "100%",
  height: "170px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  padding: "16px 0px 10px 16px",
  borderRadius: "12px",
  background: "#18181C",
  cursor: "pointer",
  // borderBottom: 'linear-gradient(93.03deg, #D6FC3E -13.97%, #D6FC3E 111.2%)',

  ".saving": {
    marginTop: "10px",
    fontFamily: "DM Sans",
    fontWeight: 500,
    fontSize: "12px",
    color: "#D6D7D8",
  },
  ".earn": {
    width: "100%",
    fontFamily: "Inter",
    fontWeight: 600,
    fontSize: "20px",
    color: "#FFFFFF",
  },
  ".return": {
    fontFamily: "Inter",
    fontWeight: 500,
    fontSize: "14px",
    color: "#D6D7D8",
  },
  ".dollar": {
    fontFamily: "Inter",
    fontWeight: 600,
    fontSize: "24px",
    color: "#FFFFFF",
  },
  ".change": {
    width: "90px",
    // heigth:"39px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    Padding: "8px",
    borderRadius: "8px",
    background: "#212126",
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "12px",
    color: "#40BF6A",
    marginRight: "16px",
  },
}));

export const CopyCard = styled(Box)(() => ({
  width: "100%",
  height: "230px",
  display: "flex",
  flexDirection: "column",
  padding: "44px 34px 70px 23px",
  marginBottom: "20px",
  background: "url(/copy.png)",
  backgroundSize: "cover",
  borderRadius: "12px",
  gap: "16px",
  ".title": {
    fontFamily: "DM Sans",
    fontWeight: 700,
    fontSize: "24px",
    color: "#FFFFFF",
  },
  ".nairobi": {
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "12px",
    color: "#FFFFFF",
  },
}));
export const CryptoCard = styled(Box)(() => ({
  width: "100%",
  height: "236px",
  display: "flex",
  flexDirection: "column",
  padding: "47px 50px 40px 28px",
  background: "url(/hangout.jpg)",
  backgroundSize: "cover",
  borderRadius: "15px",
  gap: "10px",
  ".title": {
    fontFamily: "DM Sans",
    fontWeight: 700,
    fontSize: "24px",
    color: "#FFFFFF",
  },
}));

export const ClassCard = styled(Box)(() => ({
  width: "100%",
  height: "236px",
  display: "flex",
  flexDirection: "column",
  padding: "47px 50px 40px 28px",
  background: "url(/class.jpg)",
  backgroundSize: "cover",
  borderRadius: "15px",
  gap: "10px",
  ".title": {
    fontFamily: "DM Sans",
    fontWeight: 700,
    fontSize: "24px",
    color: "#FFFFFF",
  },
}));

export const Revcard = styled(Box)(() => ({
  width: "165px",
  height: "188px",
  display: "flex",
  flexDirection: "column",
  background: "#212126",
  borderRadius: "10px",
  gap: "6px",
  ".title": {
    fontFamily: "DM Sans",
    fontWeight: 700,
    fontSize: "px",
    color: "#FFFFFF",
  },
  ".join": {
    display: "flex",
    alignItems: "center",
    gap: "2px",
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "10px",
    color: "#575B66",
  },
  ".rate": {
    display: "flex",
    alignItems: "center",
    gap: "2px",
    fontFamily: "DM Sans",
    fontWeight: 400,
    fontSize: "10px",
    color: "#6B7280",
  },
}));

export const MCard = styled(Box)(() => ({
  width: "100%",
  height: "161px",
  display: "flex",
  flexDirection: "column",
  alignItems: "start",
  justifyContent: "center",
  backgroundImage: "url(/NBG.svg)",
  backgroundSize: "cover",
  borderRadius: "8px",
  padding: "16px",
  gap: "8px",
  marginTop: "20px",
}));
