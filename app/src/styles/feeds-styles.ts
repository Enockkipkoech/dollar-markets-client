import { Box, styled } from "@mui/material";
export const Wrapper = styled(Box)(() => ({
  width: "90%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  padding: "5% 0",
  gap: "20px"
}));

export const RowFlex = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  fontFamily: "Montserrat",

  color: "#1E2D7C",
  ".heading": {
    fontWeight: "700",
    fontSize: "18px"
  },
  ".see-text": {
    fontWeight: "400",
    fontSize: "12px"
  }
}));
