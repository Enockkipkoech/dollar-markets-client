import { Box, Button, styled } from "@mui/material";

export const OurProTradersWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  height: "calc(100% )",
  padding: "20px",
  background: "#F8F9FA",
  fontFamily: "Montserrat",

  h1: {
    // fontFamily: "Inter",
    fontSize: "20px",
    fontWeight: "500",
    color: "#0063F5",
  },

  ".green_text": {
    fontSize: "10px",
    fontWeight: "500",
    color: "#16930C",
  },

  ".blue_text": {
    fontSize: "10px",
    fontWeight: "500",
    color: "#0063F5",
  },
  ".gray-tag-box": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "15px",
    padding: "2px 6px",
    borderRadius: "4px",
    background: "#F0F0F0",
    width: "fit-content",
  },
}));

export const ProTraderCard = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  borderRadius: "7px",
  boxShadow: "0px 2px 4px 0px #00000013",
  padding: "20px 0",
  background: "#FFFFFF",
  fontFamily: "Inter",

  ".trader": {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottom: "0.5px solid #DCD9CE",
    padding: "0 10px 20px 10px",

    img: {
      width: "33px",
      height: "32px",
      borderRadius: "6px",
    },

    //Note: was updated in desing
    ".name": {
      // fontSize: "12px",
      // fontWeight: "500",
      // color: "#393939",
    },

    ".followers": {
      // fontSize: "9px",
      // fontWeight: "700",
      // color: "#0063F5",
    },
  },
}));

export const TraderSinglePermance = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  marginTop: "20px",

  ".Perfomance": {
    fontFamily: "Inter",
    h1: {
      fontSize: "14px",
      fontWeight: "500",
      color: "#0063F5",
    },
  },
}));

export const InvestmentCard = styled(Box)(() => ({
  display: "flex",
  padding: "30px 15px",
  borderRadius: "12px",
  background: "#0063F5",
  boxShadow: "0px 2px 4px 0px #00000013",
  justifyContent: "space-between",

  ".small_text": {
    fontSize: "9px",
    fontWeight: "400",
    fontFamily: "Inter",
    color: "#FFFFFF",
  },
  ".big_text": {
    fontSize: "12px",
    fontWeight: "500",
    fontFamily: "Inter",
    color: "#FFFFFF",
  },

  ".tag": {
    background: "#FFFFFF33",
    fontSize: "9px",
    color: "#FFFFFF",
    fontWeight: "400",
    img: {
      marginRight: "4px",
    },
  },
}));

//my prp trader button with icon
export const RoundButton = styled(Button)(() => ({
  padding: "0 !important",
  borderRadius: "50%",
  width: "24px",
  height: "24px",
  minWidth: "24px",
  background: "#F0F0F0",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  ":hover": {
    background: "#E0E0E0",
  },

  ".ArrowRightIcon": {
    display: "flex",
    img: {
      marginLeft: "4px",
      width: "16px",
      height: "14px",
    },
  },
}));

export const Drawdown = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "3px",
}));

export const DrawdropTitle = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  color: "#6C6C6C",
  fontSize: "9px",
  alignItems: "center",
}));
