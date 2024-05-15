import { Box, styled } from "@mui/material";

export const NavContainer = styled(Box)(() => ({
  // marginTop: "10px",
  width: "100%",
  height: "49px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#F8F9FA",
  position: "relative",
  // top: 0,
  // left: 0,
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
  padding: "0 20px",
  backgroundPosition: "right",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",

  ".logo": {
    cursor: "pointer"
  }
}));
