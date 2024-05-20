import { Margin } from "@mui/icons-material";
import { Box, Button, styled } from "@mui/material";

export const CardContainer = styled(Box)(() => ({
  background: "#EDF1F7",
  borderRadius: "12px",
  padding: "5%",
  marginTop: "10px",

  ".balance": {
    fontFamily: "Roboto",
    fontSize: "18px",
    fontWeight: "600",
  },
  ".title": {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: "400",
  },
  ".currency": {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: "400",
    display: "flex",
    alignItems: "center",
    justifyContent: "end",
    width: "100%",
  },
}));

export const ItemsRow = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
}));
export const ItemsColumn = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  justifyContent: "flex-start",
  alignItems: "flex-start",
}));

export const InstantText = styled(Box)(() => ({
  fontFamily: "Roboto",
  fontSize: "12px",
  fontWeight: "400",
  color: "#828282",
}));

//ip2p
export const Ip2pContainer = styled(Box)(() => ({
  padding: "5%",
  marginTop: "10px",
  h1: {
    fontFamily: "Plus Jakarta Sans",
    fontSize: "18px",
    fontWeight: "600",
  },
}));

export const BuySellTabsWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
  border: "0.5px solid #000000",
  width: "134px",
  height: "42px",
  borderRadius: "4px",
  marginTop: "15px",
  padding: "0 5px",
}));

export const BuySellTab = styled(Button)(() => ({
  borderRadius: "5px",
  cursor: "pointer",
  color: "#707070",
  minWidth: "50px",
  height: "30px",
  textTransform: "none",
  fontFamily: "Montserrat",
  fontSize: "16px",
  fontWeight: "400",

  "&.active": {
    background: "#D3D3D3",
    color: "#707070",
  },
}));

export const ItemsSelectBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  width: "100%",
  height: "59px",
  background: "#FFFFFF",
  marginTop: "15px",
  border: "1px solid #8282821A",
  boxShadow: "0px 2px 114px 0px #0000000D",
  borderRadius: "4px",
}));

export const AdContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  overflowX: "hidden",
  overflowY: "auto",
  marginTop: "10px",
  gap: "10px",
}));

export const AdCard = styled(Box)(() => ({
  background: "#FFFFFF",
  width: "100%",
  minHeight: "124px",
  borderRadius: "8px",
  padding: "10px 12px",
  ".ad-user-icon": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    width: "10px",
    height: "10px",
    marginRight: "5px",
    img: {
      width: "100%",
      height: "100%",
      borderRadius: "inherit",
    },
  },
  header: {
    fontFamily: "Roboto",
    color: "#242424",
    fontSize: "14px",
  },

  ".desc": {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    fontFamily: "Montserrat",
    color: "#707070",
    fontSize: "10px",
    fontWeight: "400",
    width: "fit-content",
    p: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      "&:not(:first-of-type)": {
        margin: "auto 5px",
      },
      "&:first-of-type": {
        marginRight: "5px",
      },
      svg: {
        margin: "1px 1px 0 0",
        width: "8px",
        height: "8px",
      },
    },
  },
  ".instant-pay-tag": {
    fontFamily: "Roboto",
    fontSize: "12px",
    fontWeight: "500",
    color: "#5474FD",
  },

  ".amount": {
    fontFamily: "Montserrat",
    fontSize: "14px",
    fontWeight: "600",
    color: "#242424",
  },
  ".grayFade": {
    fontFamily: "Montserrat",
    fontSize: "10px",
    fontWeight: "400",
    color: "#707070",
    marginRight: "5px",
    span: {
      color: "#242424",
      fontWeight: "500",
    },
  },
}));

export const BuySellBtn = styled(Button)(() => ({
  width: "83px",
  height: "32.5px",
  borderRadius: "6px",
  textTransform: "none",
  fontFamily: "Inter",
  fontSize: "14px",
  fontWeight: "600",
  color: "#FFFFFF",
  background: "#2EBD85",
  transition: "all 0.3s ease-in-out",
}));
