import { Height, Padding } from "@mui/icons-material";
import { backdropClasses, Box, styled, Typography } from "@mui/material";

export const NewsContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  height: "100%",
  width: "100%"
}));
export const NewsWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  padding: "12px",
  width: "100%",
  fontFamily: "Montserrat"
}));
export const NewsBox = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  justifyContent: "space-between",
  alignItems: "center",
  textAlign: "center",
  paddingTop: "1rem"
}));
export const NewsTitle = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  fontSize: "22px",
  fontWeight: "600"
}));
export const NewsLabel = styled(Box)(() => ({
  display: "flex",
  fontSize: "16px",
  fontWeight: "500",
  alignItems: "center",
  color: "#2752E7"
}));
export const NewsCard = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  width: "100%",
  paddingTop: "8px",
  gap: "2rem"
}));
export const NewsData = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "5px"
}));
export const NewsSubtitles = styled(Box)(() => ({
  display: "flex",
  gap: "5px",
  color: "#707070",
  fontSize: "12px"
}));
export const NewsText = styled(Typography)(() => ({
  fontSize: "14px",
  fontWeight: "400",
  fontFamily: "Montserrat",
  display: "-webkit-box",
  overflow: "hidden",
  "-webkit-line-clamp": "3",
  "-webkit-box-orient": "vertical"
}));

export const ProConatiner = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  width: "100%",
  fontFamily: "DM Sans",
  backgroundColor: "#18181C",
  ".upgrade": {
    color: "#FFFFFF",
    fontSize: "17px",
    fontWeigth: "700"
  },
  ".subs": {
    color: "#FFFFFF",
    fontSize: "13px",
    fontWeigth: "400"
  },
  ".partner": {
    color: "#575B66",
    fontSize: "12px",
    fontWeigth: "400"
  },
  ".event": {
    display: "flex",
    background: "#212126",
    color: "#575B66",
    padding: "3px 8px",
    borderRadius: "45px",
    fontSize: "12px",
    fontWeight: "400",
    cusor: "pointer"
  },
  ".arrow": {
    position: "absolute",
    top: "50%",
    right: "5px",
    transform: "translateY(-50%)",
    color: "#FFFFFF",
    cursor: "pointer"
  }
}));

export const JoinCardContainer = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "1rem",
  padding: "25px 10px",
  width: "100%",
  // height: "166px",
  fontFamily: "DM Sans",
  backgroundColor: "#18181C",
  borderRadius: "8px",
  ".title": {
    color: "#FFFFFF",
    fontSize: "18px",
    fontWeigth: "700",
    width: "161px"
  },
  ".time": {
    color: "#9397A0",
    fontSize: "11px",
    fontWeigth: "700",
    display: "flex",
    alignItems: "center",
    gap:"4px"
    
  }
}));
