import { Box, styled } from "@mui/material";

export const IconsButtonsBox = styled(Box)(({}) => ({
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  gap: "20px",

  ".subBox": {
    display: "flex",
    background: "#18181C",
    justifyContent: "center",
    alignItems: "center",
    width: "165px",
    height: "165px",
    borderRadius: "8px",
  },

  ".inner_box": {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#37415133",
    width: "48px",
    height: "48px",
    borderRadius: "8px",
  },
}));
