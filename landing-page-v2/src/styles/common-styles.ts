import { Box, styled } from "@mui/material";

export const Wrapper = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  height: "100vh",
  border: "1px solid #D6FC3E",
  overflowX: "hidden",
  overflowY: "auto",
  scrollSnapType: "y mandatory",
  WebkitOverflowScrolling: "touch",

  "@media (min-width: 600px)": {
    width: "599px",
  },
  "@media (max-width: 599px)": {
    width: "100vw",
  },
}));
