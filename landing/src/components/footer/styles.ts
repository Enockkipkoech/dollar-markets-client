import { Box, styled } from "@mui/material";

export const FooterContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  backgroundColor: "#212126",
//   minHeight: "100px",
  padding: "30px",
  justifyContent: "center",
  alignItems: "center",
  h1: {
    color: "#8E8E92",
    fontWeight: "400",
    fontSize: "12px",
    fontFamily: "DM Sans",
  },
  ".socials": {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    width: "70%",
    marginTop: "40px",
    ".socials__icons": {
      display: "flex",
      backgroundColor: "#2B2B31",
      padding: "15px",
      borderRadius: "50%",
      img: {
        display: "flex",
        width: "16px",
        height: "16px",
      },
    },
  },
}));
