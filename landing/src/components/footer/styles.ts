import { Box, styled } from "@mui/material";

export const FooterContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  backgroundColor: "#212126",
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
    alignItems: "flex-start",
    gap: "15px",
    width: "100%",
    marginTop: "40px",
    marginRight: "10px",
    ".socials__icons": {
      display: "flex",
      backgroundColor: "#2B2B31",
      borderRadius: "50%",
      img: {
        display: "flex",
        width: "17px",
        height: "16px",
      },
    },
  },
}));

export const FooterPages = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "auto",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "40px",
  gap: "10px",


  h2: {
    color: "#8E8E92",
    fontWeight: "400",
    fontSize: "12px",
    fontFamily: "DM Sans",
  },
}));

export const FooterGrid = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  height: "auto",
  // justifyContent: "space-between",
  alignItems: "center",
  gap: "8px",
}));

export const FooterRights = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  height: "100%",
  color: "#585151",
}));

export const FooterGrid2 = styled(Box)(() => ({
display: "flex",
width: "100%",
height: "auto",
alignItems: "flex-start",
gap:"25px",
marginTop: "20px",
}));

export const WebCard = styled(Box)(() => ({
  display: "flex",
  width: "121px",
  height: "34px",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  color: "#F4F5F7",
  fontWeight: "400",
  fontSize: "12px",
  fontFamily: "DM Sans",
  borderRadius: "4px",
  background: "#2B2B31",
  }));