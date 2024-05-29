import { Box, styled } from "@mui/material";

export const SubscriptionContainer = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  alignItems: "start",
  justifyContent: "center",
  paddingTop: "7%",
  height: "100vh"
}));
export const SubscriptionWrapper = styled(Box)(() => ({
  width: "343px",
  height: "267px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  fontFamily: "Montserrat",
  boxShadow: "0px 2px 4px 0px rgba(0, 0, 0, 0.25)",
  borderRadius: "8px",
  paddingTop: "20px",

  ".heading": {
    fontSize: "18px",
    fontWeight: "400",
    color: "#111111"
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

