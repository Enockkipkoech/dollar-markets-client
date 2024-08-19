import { BottomNavigation, Box, styled } from "@mui/material";

export const CurvedHomeWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  position: "relative",
  width: "80px",
  height: "60px",
  top: "-20px", // Adjust this to position the curve properly
}));

export const CurvedHome = styled(Box)(({ theme }) => ({
  width: "70px",
  height: "70px",
  backgroundColor: theme.palette.cardBg.main,
  borderRadius: "50% 50% 0 0", // This creates a top curve only
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  // boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.25)",
  cursor: "pointer",
  zIndex: 99999,
}));

export const BottomNavbarWrapper = styled(BottomNavigation)(({ theme }) => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  height: "57px",
  // width: "100%",
  margin: "auto",
  padding: "0 10px",
  background: theme.palette.cardBg.main,
  boxShadow: "8px 0px 16px 0px #00000026",
  position: "fixed",
  bottom: 0,
  left: "50%",
  transform: "translateX(-50%)",
  zIndex: 99999,
  "@media (min-width: 600px)": {
    width: "395.5px",
  },
  "@media (max-width: 599px)": {
    width: "100vw",
  },
}));

export const IconAndTextWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "70px",
  gap: "5px",
  cursor: "pointer",

  span: {
    fontSize: "10px",
    fontFamily: "DM Sans",
    fontWeight: "400",
    color: theme.palette.primary.main,

    "&.active": {
      color: theme.palette.secondary.main,
    },
  },
}));
