import { BottomNavigation, Box, styled } from "@mui/material";

export const BottomNavbarWrapper = styled(BottomNavigation)(({theme}) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  height: "57px",
  // width: "100%",
  margin:"auto",
  padding: "0 10px",
  background: theme.palette.cardBg.main,
  boxShadow: "8px 0px 16px 0px #00000026",
  // position: "fixed",
  bottom: 0,
  left: 0,
  zIndex: 100
}));

export const IconAndTextWrapper = styled(Box)(({theme}) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "60px",
  gap: "5px",
  cursor: "pointer",

  span: {
    fontSize: "10px",
    fontFamily: "DM Sans",
    fontWeight: "400",
    color: theme.palette.primary.main,

    "&.active": {
      color: theme.palette.secondary.main
    }
  }
}));
