import { Box, styled } from "@mui/material";

export const NavContainer = styled(Box)(() => ({
  marginTop: "10px",
  width: "100%",
  height: "45px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundImage: `url("/nav/nav.svg")`,
  backgroundPosition: "left-center"
}));

export const NavWrapper = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  padding: "0 20px"
}));
