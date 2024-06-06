import { Box, styled } from "@mui/material";

export const SubscriptionContainer = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  alignItems: "start",
  justifyContent: "center",
  paddingTop: "10%",
  height: "80vh"
}));
export const SubscriptionWrapper = styled(Box)(() => ({
  width: "343px",
  height: "267px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  fontFamily: "Montserrat",
  boxShadow: "0px 2px 4px 0px #00000013",
  borderRadius: "8px",
  paddingTop: "20px",
  backgroundColor: "#FFFFFF",

  ".heading": {
    fontSize: "18px",
    fontWeight: "400",
    color: "#111111",
    border: "1px solid red",
    textTransform: "capitalize"
  },
  ".dollar-cut": {
    fontSize: "27px",
    fontWeight: "500",
    color: "#6B6B6B",
    textDecoration: "line-through"
  },
  ".dollar": {
    fontSize: "27px",
    fontWeight: "500"
  },
  ".monthly": {
    color: "#707070",
    fontSize: "13px",
    fontWeight: "500"
  }
}));

export const SubRow = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  alignItems: "end",
  justifyContent: "center",
  gap: "30px",
  paddingLeft: "20px",
  marginTop: "20px"
}));

export const TextContainer = styled(Box)(() => ({
  width: "90%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  margginTop: "40px",
  border: "1px solid #CFCFCF",
  borderRadius: "10px",
  marginTop: "20px",
  gap: "10px",
  height: "65px",
  ".text": {
    color: "#707070",
    fontSize: "13px",
    fontWeight: "400"
  }
}));
