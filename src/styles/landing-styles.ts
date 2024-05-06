import { Box, styled } from "@mui/material";

export const LandingWrapper = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "auto",
  fontFamily: "Inter",
  padding: "20px",
  h1: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#0063F5",
    textAlign: "center",
    marginTop: "20px"
  },

  ".landing-header-text": {
    fontSize: "12px",
    fontWeight: "400",
    color: "#393939",
    textAlign: "center",
    margin: "10px 0"
  },
  ".sub-header": {
    fontSize: "14px",
    fontWeight: "500",
    color: "#0063F5",
    textAlign: "left",
    width: "100%"
  },
  ".header": {
    fontSize: "14px",
    fontWeight: "500",
    lineHeight: " 16.94px",
    textAlign: "left"
  },
  ".landing-text": {
    fontSize: "14px",
    fontWeight: "400",
    lineHeight: " 16.94px",
    colors: "#000000",
    textAlign: "left"
  }
}));
export const ImageContainer = styled("img")(() => ({
  maxWidth: "80%",
  width: "300px"
}));

export const LandingButton = styled("button")(() => ({
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#0063F5",
  width: "80%",
  height: "40px",
  borderRadius: "5px",
  marginTop: "20px",
  border: "none",
  cursor: "pointer",
  fontSize: "14px",
  fontWeight: "500"

  //   "&:hover": {
  //     backgroundColor: "#0063F5"
  //   }
}));

export const LandingCardContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  width: "100%",
  alignItems: "center",
  justifyContent: "start",
  height: "121px",
  fontFamily: "Inter",
  gap: "20px",
  marginTop: "20px",
  img: {
    width: "100px",
    height: "100%",
    objectFit: "cover",
    borderRadius: "10px"
  }
}));

export const LandingFooter = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "start",
  justifyContent: "start",
  width: "100%",
  marginTop: "20px",
  height: "auto",
  fontFamily: "Inter",
  padding: "20px 0",
  backgroundColor: "#EAEAEA",
  gap: "10px"
}));

export const FooterText = styled(Box)(() => ({
  fontSize: "12px",
  fontWeight: "400",
  color: "#393939",
  textAlign: "center",
  width: "100%"
}));
