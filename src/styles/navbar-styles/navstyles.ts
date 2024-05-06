import { BottomNavigation, Box, styled } from "@mui/material";

export const BottomNavbarWrapper = styled(BottomNavigation)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  height: "57px",
  width: "100%",
  padding: "0 28px",
  background: "#F8F9FA",
  boxShadow: "8px 0px 16px 0px #00000026",
  position: "fixed",
  bottom: 0,
  left: 0,
  zIndex: 100,
}));

export const IconAndTextWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "40px",
  gap: "5px",
  cursor: "pointer",

  span: {
    fontSize: "10px",
    fontFamily: "Roboto",
    fontWeight: "700",
    color: "#777777",

    "&.active": {
      color: "#0063F5",
    },
  },
}));
