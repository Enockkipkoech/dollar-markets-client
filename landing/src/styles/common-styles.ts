import { Box, styled } from "@mui/material";

export const Wrapper = styled(Box)(() => ({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100vh",
  left: "50%",
  transform: " translateX(-50%)",

  "@media (min-width: 600px)": {
    width: "390px",
  },
  "@media (max-width: 599px)": {
    width: "100vw",
    
  },
}));