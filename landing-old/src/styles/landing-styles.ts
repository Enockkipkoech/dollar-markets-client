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
    fontSize: "65px",
    fontWeight: "700",
    color: "#FFFFFF",
    textAlign: "start",
    marginTop: "20px",
    fontFamily: "Integral CF",
  },

  h3: {
    fontSize: "52px",
    fontFamily: "Integral CF",
    fontWeight: "600",
    color: "#FFFFFF",
  },

  h4: {
    fontSize: "52px",
    fontFamily: "Integral CF",
    fontWeight: "600",
    color: "#333333",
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
    fontSize: "20px",
    fontWeight: "600",
    color: "#FFFFFF",
    textAlign: "start",
    margin: "10px 0",
    fontFamily: "Montserrat",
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
      fontSize: "32px",
      fontWeight: "700",
      color: "#FFFFFF",
      textAlign: "center",
      marginTop: "20px",
      fontFamily: "Integral CF",
    },

    h5: {
      display: "none",
    },

    h3: {
      fontSize: "24px",
      fontFamily: "Integral CF",
      fontWeight: "600",
      color: "#FFFFFF",
    },

    h4: {
      fontSize: "24px",
      fontFamily: "Integral CF",
      fontWeight: "600",
      color: "#333333",
    },

    ".landing-header-text": {
      fontSize: "13px",
      fontWeight: "600",
      color: "#FFFFFF",
      textAlign: "center",
      margin: "10px 0",
      fontFamily: "Montserrat",
      text: "Bold",
    },
  },
}));

export const LandingWrapper2 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  width: "100vw",
  height: "100vh",
  position: "relative",
  backgroundImage: "url(/bgn.png)",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  backgroundSize: "cover",
  "@media (max-width: 768px)": {
    backgroundImage: "url(/pbg.png)",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
    height: "90vh",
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
  justifyContent: "center",
  gap: "18px",
  width: "100vw",
  height: "10vh",
  position: "fixed",
  top: "0",
  margin: "auto",
  zIndex: 2,
  overflow: "hidden",
  backgroundColor: "#06080F",
  "@media (max-width: 768px)": {
    width: "100vw",
    padding: "2.7rem",
    overflow: "hidden",
    height: "10vh",
    alignItems: "center",
    justifyContent: "center",
    display: "flex",
  },
}));

export const LandingWrapper4 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "80vw",
  height: "auto",
  padding: "1% 0",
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

export const ResponsiveImage = styled("img")(() => ({
  width: "133px",
  height: "42px",
  "@media (max-width: 768px)": {
    width: "76px",
    height: "24.25px",
  },
}));

export const ResponsiveImage2 = styled("img")(() => ({
  width: "106px",
  height: "107px",
  "@media (max-width: 768px)": {
    width: "94px",
    height: "94px",
  },
}));

export const ResponsiveImage3 = styled("img")(() => ({
  color: "#FFFFFF",
  positon: "fixed",
  marginLeft: "70%",
  marginTop: "20px",
  display: "flex",
  cursor: "pointer",
}));

export const ResponsiveImage5 = styled("img")(() => ({
  color: "#175CE1",
  positon: "fixed",
  marginLeft: "95%",
  display: "flex",
  cursor: "pointer",
}));

export const arrowRight = styled("img")(() => ({
  width: "116px",
  height: "108px",
}));

export const LandingButton = styled("button")(() => ({
  color: "#F8F9FA",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#0063F5",
  width: "25%",
  height: "48px",
  borderRadius: "5px",
  marginTop: "20px",
  border: "none",
  cursor: "pointer",
  fontFamily: "Montserrat",
  fontSize: "14px",
  fontWeight: "600",
  "@media (max-width: 768px)": {
    color: "#F8F9FA",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0063F5",
    width: "70%",
    height: "40px",
    borderRadius: "5px",
    marginTop: "30px",
    border: "none",
    cursor: "pointer",
    fontFamily: "Montserrat",
    fontSize: "14px",
    fontWeight: "600",
  },
}));

export const LandingButton3 = styled("button")(() => ({
  color: "#F8F9FA",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#0063F5",
  width: "200px",
  marginLeft: "70%",
  position: "absolute",
  height: "40px",
  borderRadius: "5px",
  marginTop: "40px",
  border: "none",
  cursor: "pointer",
  fontFamily: "Montserrat",
  fontSize: "14px",
  fontWeight: "600",
  "@media (max-width: 768px)": {
    display: "flex",
    width: "120px",
    textAlign: "center",
    marginLeft: "55%",
  },
}));

export const LandingButton4 = styled("button")(() => ({
  color: "#F8F9FA",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#0063F5",
  width: "100px",
  marginLeft: "80%",
  position: "absolute",
  height: "40px",
  borderRadius: "5px",
  marginTop: "40px",
  border: "none",
  cursor: "pointer",
  fontFamily: "Montserrat",
  fontSize: "14px",
  fontWeight: "600",
  "@media (max-width: 768px)": {
    display: "flex",
    marginBottom: "53px",
    width: "120px",
    textAlign: "center",
    marginLeft: "60%",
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

  "@media (max-width: 768px)": {
    color: "#F8F9FA",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0063F5",
    width: "70%",
    height: "40px",
    borderRadius: "5px",
    marginTop: "20px",
    border: "none",
    cursor: "pointer",
    fontFamily: "Montserrat",
    fontSize: "14px",
    fontWeight: "600",
  },
}));

export const LandingCardContainer5 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  height: "auto",
  backgroundColor: "#06080F",
  padding: "15px",
  "@media (max-width: 768px)": {
    height: "auto",
  }
}));

export const LandingCardContainer = styled(Box)(() => ({
  display: "flex",
  width: "65%",
  height: "80vh",
  alignItems: "center",
  justifyContent: "space-evenly",
  padding: "5px",
  borderRadius: "10px",
  backgroundColor: "#06080F",
  "@media (max-width: 768px)": {
    height: "auto",
    width: "100%",
    display: "flex",
    flexDirection: "row",
  }
}));

export const LandingCardContainer2 = styled(Box)(() => ({
  display: "flex",
  width: "65%",
  height: "70vh",
  flexWrap: "wrap",
  alignItems: "flex-start",
  justifyContent: "space-evenly",
  fontFamily: "Inter",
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
    overflowX: "scroll",
    width: "100%",
    height: "auto",
    flexWrap: "nowrap",
    alignItems: "center",
    justifyContent: "flex-start",
    fontFamily: "Inter",
    gap: "10px",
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
  width: "45%",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px",
  backgroundColor: "#132436",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  gap: "10px",
  height: "45%",

  h6: {
    color: "#FFFFFF",
    fontSize: "23px",
    fontFamily: "Montserrat",
    fontWeight: "700",
  },
  p: {
    fontSize: "16px",
    fontWeight: "400",
    color: "#5C667B",
    fontFamily: "Inter",
    textAlign: "start",
  },
  "@media (max-width: 768px)": {
    h6: {
      color: "#FFFFFF",
      fontSize: "18px",
      fontFamily: "Montserrat",
      fontWeight: "600",
      textAlign: "start",
    },
    p: {
      fontSize: "14px",
      fontWeight: "400",
      color: "#5C667B",
      fontFamily: "Inter",
      textAlign: "start",
    },
    width: "95%",
    height: "350px",
    marginRight: "10px",
    flex: "0 0 auto",
  },
}));

export const TextContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "start",
  gap: "10px",
}));
export const LandingCardContainer3 = styled(Box)(() => ({
  display: "flex",
  width: "10%",
  height: "50vh",
  alignItems: "center",
  fontFamily: "Inter",
  padding: "5px",
  borderRadius: "10px",
  backgroundColor: "pink",
}));

export const LandingCard2 = styled(Box)(() => ({
  width: "25%",
  borderRadius: "10px",
  boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px",
  backgroundColor: "#FFFFFF",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  gap: "10px",
  height: "85%",
  backgroundImage: "url(/rbg.png)",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  backgroundSize: "cover",
  h6: {
    color: "#333333",
    fontSize: "27px",
    ontFamily: "Inter",
    fontWeight: "600",
  },
  p: {
    fontSize: "16px",
    fontWeight: "400",
    color: "#5C667B",
    fontFamily: "Montserrat",
  },
  "@media (max-width: 768px)": {
    h6: {
      color: "#333333",
      fontSize: "18px",
      ontFamily: "Montserrat",
      fontWeight: "600",
    },
    p: {
      fontSize: "14px",
      fontWeight: "400",
      color: "#5C667B",
      fontFamily: "Montserrat",
    },
    width: "100%",
    height: "25%",
    display:"none",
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

  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
}));

export const FooterFlexRow4 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  width: "auto%",

  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "row",
    alignItems: "start",
    width: "100%",
  },
}));

export const FooterFlexRow5 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  width: "auto%",

  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "row",
    alignItems: "start",
    width: "100%",
  },
}));

export const FooterFlexRow2 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  width: "auto%",
  marginLeft: "70%",
  postion: "absolute",
  marginTop: "62px",

  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    gap: "20px",
    justifyContent: "center",
    marginLeft: "0",
    marginTop: "0",
  },
}));

export const FooterFlexRow3 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "start",
  alignItems: "start",
  width: "auto%",
  gap: "10px",
  marginRight: "70%",
  marginTop: "150px",
  position: "absolute",

  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "row",
    alignItems: "start",
    width: "100%",
    gap: "20px",
    position: "relative",
    marginRight: "-20%",
    marginTop: "0",
  },
}));

export const FooterText = styled(Box)(() => ({
  fontSize: "18px",
  fontWeight: "400",
  color: "#393939",
  textAlign: "center",
  width: "100%",
  whiteSpace: "nowrap",
  fontFamily: "Inter",
  "@media (max-width: 768px)": {
    fontSize: "12px",
    fontWeight: "400",
    color: "#393939",
    textAlign: "center",
    width: "100%",
    marginLeft: "15%",
  },
}));

export const FooterText2 = styled(Box)(() => ({
  fontSize: "18px",
  fontWeight: "400",
  color: "#393939",
  textAlign: "center",
  width: "auto",
  whiteSpace: "nowrap",
  position: "absolute",
  marginTop: "75px",
  fontFamily: "Inter",

  "@media (max-width: 768px)": {
    fontSize: "12px",
    fontWeight: "400",
    color: "#393939",
    textAlign: "center",
    width: "90%",
    position: "none",
    marginTop: "135px",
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
    fontSize: "12px",
    fontWeight: "500",
    color: "#0063F5",
    fontFamily: "Montserrat"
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
  justifyContent: "center",
  width: "80vw",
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
  alignItems: "center",
  justifyContent: "center",
  width: "100vw",
  height: "auto",
  marginTop: "40px",
  gap: "20px",

  "@media (max-width: 768px)": {
    width: "100vw",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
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

export const GWrapper = styled(Box)(() => ({
  display: "flex",
  width: "85%",
  alignItems: "center",
  fontFamily: "Inter",
}));

export const Grid1 = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  height: "auto",
}));

export const Grid2 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "end",
  justifyContent: "center",
  height: "auto",
  gap: "40px",
  width: "100%",
  marginTop: "25px",
  "@media (max-width: 768px)": {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "20px",
    width: "100%",
    marginTop: "25px",
  },
}));

export const Preview = styled("img")(() => ({
  width: "330px",
  height: "542px",
  "@media (max-width: 768px)": {
    display: "none",
  },
}));

export const GridCard = styled(Box)(() => ({
  width: "625px",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 12px",
  backgroundColor: "#EEF0F2",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  gap: "10px",
  height: "200px",

  h6: {
    color: "#006CE0",
    fontSize: "20px",
    ontFamily: "Montserrat",
    fontWeight: "600",
  },

  ".h7": {
    color: "#666666",
    fontSize: "13px",
    fontFamily: "Montserrat",
    fontWeight: "700",
  },
  p: {
    fontSize: "16px",
    fontWeight: "400",
    color: "#888F9F",
    fontFamily: "Inter",
  },
  "@media (max-width: 768px)": {
    width: "340px",
    height: "200px",
    h6: {
      color: "#006CE0",
      fontSize: "18px",
      ontFamily: "Montserrat",
      fontWeight: "600",
    },

    ".h7": {
      color: "#666666",
      fontSize: "13px",
      fontFamily: "Montserrat",
      fontWeight: "700",
    },
    p: {
      fontSize: "14px",
      fontWeight: "400",
      color: "#888F9F",
      fontFamily: "Inter",
    },
  },
}));

export const ResponsiveImage4 = styled("img")(() => ({
  width: "112px",
  height: "90px",
}));

export const Grid4 = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "20px",
}));

export const Grid5 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "start",
  justifyContent: "center",
  gap: "10px",
  textAlign: "start",
}));
