import { Box, styled } from "@mui/material";

export const NavContainer = styled(Box)(() => ({
  width: "100%",
  height: "54px",
  display: "flex",
  // alignItems: "center",
  justifyContent: "center",
  position: "relative",
  zIndex: 100,
}));

export const NavWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  height: "54px",
  backgroundImage: "url(/nav/new.svg)",
  backgroundPosition: "center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  position: "relative",
  zIndex: 1,

  ".logo": {
    cursor: "pointer",
  },

  "& > *": {
    position: "relative",
    zIndex: 2,
  },
}));

export const LandingNavWrapper = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  height: "100%",
  padding: "5% 0 0 8%",
  backgroundPosition: "right",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",

  ".logo": {
    cursor: "pointer",
  },
}));
