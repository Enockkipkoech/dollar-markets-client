import { Box, styled } from "@mui/material";

export const NavContainer = styled(Box)(() => ({
  width: "100%",
  height: "49px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#F8F9FA",
  position: "relative",
  zIndex: 100
}));

export const NavWrapper = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  height: "100%",
  padding: "0 20px",
  backgroundImage: `url("/nav/nav.svg")`,
  backgroundPosition: "right",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",

  ".logo": {
    cursor: "pointer"
  }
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
    cursor: "pointer"
  },
  "@media (max-width: 768px)": {
    padding: "18% 0 0 5%"
  }
}));
