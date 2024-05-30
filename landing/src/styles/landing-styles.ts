import { Box, Button, styled } from "@mui/material";

export const LandingWrapper = styled(Box)(() => ({
  width: "100vw",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "auto",
  fontFamily: "Inter",

  h1: {
    fontSize: "50px",
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "start",
    marginTop: "20px",
    fontFamily: "Integral CF",
  },

  h5: {
    color: "#FFFFFF",
    marginLeft: "77%",
    width: "auto",
    position: "absolute",
    marginTop: "40px",
    fontSize: "16px",
  },

  ".landing-header-text": {
    fontSize: "12px",
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "start",
    margin: "10px 0",
    fontFamily: "Monteserrat",
    text: "Bold",
  },
  ".sub-header": {
    fontSize: "14px",
    fontWeight: "500",
    color: "#0063F5",
    textAlign: "left",
    width: "100%",
  },
  ".header": {
    fontSize: "14px",
    fontWeight: "500",
    lineHeight: " 16.94px",
    textAlign: "left",
  },
  ".landing-text": {
    fontSize: "12px",
    fontWeight: "400",
    lineHeight: "normal",
    colors: "#000000",
    textAlign: "left",
  },
  ".discover-text": {
    fontSize: "12px",
    fontWeight: "400",
    fontFamily: "Roboto",
    width: "200px",
    textAlign: "center",
    color: "#415156",
  },
  "@media (max-width: 768px)": {
    h1: {
      fontSize: "24px",
      fontWeight: "600",
      color: "#FFFFFF",
      textAlign: "center",
      marginTop: "20px",
      fontFamily: "Integral CF",
    },
    h5: {
      display: "none",
    },
    ".landing-header-text": {
      fontSize: "12px",
      fontWeight: "600",
      color: "#FFFFFF",
      textAlign: "center",
      margin: "10px 0",
      fontFamily: "Monteserrat",
      text: "Bold",
    },
  },
}));

export const LandingWrapper2 = styled(Box)(() => ({
  backgroundColor: "#09154D",
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  width: "100vw",
  height: "auto",
  position: "relative",
  borderRadius: "20px",
  "@media (max-width: 768px)": {
    height: "67vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
}));

export const LandingWrapper3 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  gap: "18px",
  width: "100vw",
  position: "fixed",
  padding: "1rem",
  margin: "auto",
  zIndex: 2,
  overflow: "hidden",
  background:"inherit",
  marginBottom: "480px",
  backgroundColor: "#09154D",
  // marginRight:"4%",
  "@media (max-width: 768px)": {
    marginBottom: "540px",
    width:"100vw",
    padding:"1rem",
  },
}));

export const LandingWrapper4 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "80vw",
  height: "auto",
  "@media (max-width: 768px)": {
    width: "100vw",
  },
}));

export const ImageContainer = styled("img")(() => ({
  width: "80%",
  "@media (max-width: 768px)": {
    maxWidth: "80%",
    width: "338px",
  },
}));

export const LandingButton = styled("button")(() => ({
  width: "25%",
  height: "48px",
  borderRadius: "5px",
  marginTop: "20px",
  border: "none",
  cursor: "pointer",
  fontFamily: "Montserrat",
  fontSize: "14px",
  fontWeight: "600",
  color: "#FFFFFF",
  background: "linear-gradient(145deg, #0063F5, #0063F5)",
  boxShadow:
    "-1px -5px 15px #41465b, 5px 5px 15px #0063F5, inset 5px 5px 10px #0063F5, inset -5px -5px 10px #0063F5",
  transition: "500ms",

  "&:hover": {
    boxShadow: "1px 1px 13px #0063F5, -1px -1px 13px #0063F5",
    transition: "500ms",
  },

  "&:active": {
    boxShadow: "1px 1px 13px #0063F5, -1px -1px 33px #0063F5",
    transition: "100ms",
  },
  "@media (max-width: 768px)": {
    color: "#F8F9FA",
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
    fontFamily: "Montserrat",
    fontSize: "14px",
    fontWeight: "600",
    background: "linear-gradient(145deg, #0063F5, #0063F5)",
    boxShadow:
      "-1px -5px 15px #41465b, 5px 5px 15px #0063F5, inset 5px 5px 10px #0063F5, inset -5px -5px 10px #0063F5",
    transition: "500ms",

    "&:hover": {
      boxShadow: "1px 1px 13px #0063F5, -1px -1px 13px #0063F5",
      transition: "500ms",
    },

    "&:active": {
      boxShadow: "1px 1px 13px #0063F5, -1px -1px 33px #0063F5",
      transition: "100ms",
    },
  },
}));

export const LandingButton3 = styled("button")(() => ({
  color: "#F8F9FA",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#0063F5",
  width: "100px",
  marginLeft: "85%",
  position: "relative",
  height: "40px",
  borderRadius: "5px",
  marginTop: "40px",
  border: "none",
  cursor: "pointer",
  fontFamily: "Montserrat",
  fontSize: "14px",
  fontWeight: "600",
  background: "linear-gradient(145deg, #0063F5, #0063F5)",
  boxShadow:
    "-1px -5px 15px #41465b, 5px 5px 15px #0063F5, inset 5px 5px 10px #0063F5, inset -5px -5px 10px #0063F5",
  transition: "500ms",

  "&:hover": {
    boxShadow: "1px 1px 13px #0063F5, -1px -1px 13px #0063F5",
    transition: "500ms",
  },

  "&:active": {
    boxShadow: "1px 1px 13px #0063F5, -1px -1px 33px #0063F5",
    transition: "100ms",
  },
  "@media (max-width: 768px)": {
    display:"flex",
    marginTop: "3px",
    width: "120px",
    textAlign: "center",
    marginLeft:"70%",
  },
}));

export const LandingButton2 = styled("button")(() => ({
  color: "#F8F9FA",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#0063F5",
  width: "15%",
  height: "40px",
  borderRadius: "5px",
  marginTop: "20px",
  border: "none",
  cursor: "pointer",
  fontFamily: "Montserrat",
  fontSize: "14px",
  fontWeight: "600",
  background: "linear-gradient(145deg, #8F5F8, #B8F5F8)",
  transition: "500ms",

  "&:hover": {
    boxShadow: "1px 1px 13px #B8F5F8, -1px -1px 13px #B8F5F8",
    transition: "500ms",
  },

  "&:active": {
    boxShadow: "1px 1px 13px #B8F5F8, -1px -1px 33px #B8F5F8",
    transition: "100ms",
  },
  "@media (max-width: 768px)": {
    color: "#F8F9FA",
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
    fontFamily: "Montserrat",
    fontSize: "14px",
    fontWeight: "600",
    background: "linear-gradient(145deg, #8F5F8, #B8F5F8)",
    transition: "500ms",

    "&:hover": {
      boxShadow: "1px 1px 13px #B8F5F8, -1px -1px 13px #B8F5F8",
      transition: "500ms",
    },

    "&:active": {
      boxShadow: "1px 1px 13px #B8F5F8, -1px -1px 33px #B8F5F8",
      transition: "100ms",
    },
  },
}));

export const LandingCardContainer = styled(Box)(() => ({
  display: "flex",
  width: "72%",
  height:"50vh",
  flexWrap: "wrap",
  alignItems: "flex-start", 
  justifyContent: "space-between",  
  fontFamily: "Inter",
  boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
  padding: "15px",
  borderRadius: "10px",

  ".title": {
    fontSize: "12px",
    fontWeight: "600",
    fontFamily: "Inter",
    width: "200px",
    textAlign: "start",
    color: "#242424",
  },
  "content-text": {
    fontSize: "12px",
    fontWeight: "400",
    color: "#6C6C6C",
    textAlign: "start",
    fontFamily: "Inter",
  },
  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    height: "auto",
    flexWrap: "nowrap",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Inter",
    gap: "20px",
    boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
    padding: "15px",
    borderRadius: "10px",

    ".title": {
      fontSize: "12px",
      fontWeight: "600",
      fontFamily: "Inter",
      width: "200px",
      textAlign: "start",
      color: "#242424",
    },
    "content-text": {
      fontSize: "12px",
      fontWeight: "400",
      color: "#6C6C6C",
      textAlign: "start",
      fontFamily: "Inter",
    },
  },
}));

export const LandingCard = styled(Box)(() => ({
  width: "calc(50% - 20px)", 
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px",
  backgroundColor: "#FFFFFF",  
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  gap: "10px",
  height:"auto",
  "@media (max-width: 768px)": {
    width: "100%",  
  
  },
}));

export const LandingFooter = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "20px",
  backgroundColor: "#EAEAEA",
  padding: "3% 0", 
  position: "relative",
  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "column",
    alignItems: "start",
    justifyContent: "start",
    width: "100%",
    marginTop: "20px",
    height: "auto",
    fontFamily: "Inter",
    padding: "20px",
    backgroundColor: "#EAEAEA",
    gap: "10px",
  },
}));

export const FooterFlexRow = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "center", 
  alignItems: "center",
  width: "auto%", 
  gap:"50px",

  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "row",
    alignItems: "start",
    width: "100%",
    gap: "20px",
  },
}));

export const FooterFlexRow2 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between", 
  alignItems: "center",
  width: "auto%",
  marginLeft: "70%",
  postion:"absolute",
  marginTop:"62px",
 

  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    gap: "20px",
    justifyContent: "center",
    marginLeft: "0",  
    marginTop:"0",
  },
}));

export const FooterFlexRow3 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "start", 
  alignItems: "start",
  width: "auto%", 
  gap:"10px",
  marginRight:"70%",
  marginTop:"150px",
  position:"absolute",

  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "row",
    alignItems: "start",
    width: "100%",
    gap: "20px",
    position: "none",
    marginRight:"-10%",
    marginTop:"0",
  },
}));

export const FooterText = styled(Box)(() => ({
  fontSize: "18px",
  fontWeight: "400",
  color: "#393939",
  textAlign: "center", 
  width: "100%", 
  whiteSpace: "nowrap",
  "@media (max-width: 768px)": {
    fontSize: "12px",
    fontWeight: "400",
    color: "#393939",
    textAlign: "center",
    width: "100%",
  },
}));

export const FooterText2 = styled(Box)(() => ({
  fontSize: "18px",
  fontWeight: "400",
  color: "#393939",
  textAlign: "center", 
  width: "auto", 
  whiteSpace: "nowrap",
  position:"absolute",
  marginTop:"75px",
  "@media (max-width: 768px)": {
    fontSize: "12px",
    fontWeight: "400",
    color: "#393939",
    textAlign: "center",
    width: "100%",
    position:"none",
    marginTop:"135px",
  },
}));

export const SliderContainer = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  height: "auto",
  overflowX: "scroll",
  gap: "10px",
  "&::-webkit-scrollbar": {
    display: "none",
  },
  scrollbarWidth: "none",
  msOverflowStyle: "none",

  h1: {
    fontFamily: "Inter",
    fontSize: "20px",
    fontWeight: "500",
    color: "#0063F5",
  },

  ".number-text": {
    fontSize: "16px",
    fontWeight: "900",
    color: "#5ED5A8",
    fontFamily: "Roboto",
  },

  ".green_text": {
    fontSize: "10px",
    fontWeight: "500",
    color: "#16930C",
  },

  ".blue_text": {
    fontSize: "10px",
    fontWeight: "500",
    color: "#0063F5",
  },
  ".gray-tag-box": {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "15px",
    padding: "2px 6px",
    borderRadius: "4px",
    background: "#F0F0F0",
    width: "fit-content",
  },
  ".btc-text": {
    fontSize: "14px",
    fontWeight: "400",
    color: "#1B232A",
  },
  ".deviation-text": {
    fontSize: "12px",
    fontWeight: "400",
    color: "#5ED5A8",
    fontFamily: "Roboto",
  },
}));

export const FooterFlexColumn = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  textAlign: "center",
  gap: "10px",
  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "column",
    alignItems: "start",
    justifyContent: "start",
    gap: "10px",
    width: "100%",
  },
}));

export const FlexRow = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  fontFamily: "Roboto",
}));

export const MarketAggText = styled(Box)(() => ({
  fontSize: "14px",
  fontWeight: "500",
  color: "#0063F5",
  textAlign: "start",
  fontFamily: "Inter",
}));

export const TimeTypo = styled(Box)(() => ({
  fontSize: "10px",
  fontWeight: "400",
  color: "#647082",
  fontFamily: "Inter",
}));

export const TableWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  gap: "20px",
  borderRadius: "10px",
  marginTop: "20px",
  padding: "10px",

  ".home-text": {
    fontSize: "11px",
    fontWeight: "400",
    color: "#647082",
    textAlign: "start",
    fontFamily: "Inter",
    lineHeight: "16px",
  },
}));

export const LandingBtn = styled(Button)(() => ({
  color: "#0063F5",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "5px",
  border: "0.5px solid #0063F5",
  cursor: "pointer",
  fontSize: "11px",
  fontWeight: "400",
  padding: "2px 9px 2px 9px",
  textTransform: "none",
}));


interface ActiveProp {
  active?: boolean;
}
export const CountryBtn = styled(Button)<ActiveProp>(({ active }) => ({
  color: "#6C6C6C",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "5px",
  backgroundColor: "#EAEAEA",
  cursor: "pointer",
  fontSize: "12px",
  fontWeight: "400",
  padding: "1px 9px 1px 9px",
  textTransform: "none",
  fontFamily: "Inter",
  gap: "5px",
  "&.active": {
    backgroundColor: "#0063F5",
    color: "#fff",
  },
}));

export const Wrapper2 = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "70vw",
  height: "auto",
  padding: "5% 0",
  "@media (max-width: 768px)": {
    width: "100vw",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "auto",
  },
}));

export const Wrapper3 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "center",
  width: "70vw",
  height: "auto",
  "@media (max-width: 768px)": {
    width: "100vw",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
}));

export const Wrapper4 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "80vw",
  height: "auto",
  "@media (max-width: 768px)": {
    width: "100vw",
  },
}));

export const IconWrapper = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-evenly",
  width: "70%",
  height: "auto",
  padding: "5% 0",
  "@media (max-width: 768px)": {
    width: "100vw",
    flexDirection: "column",
  },
}));


