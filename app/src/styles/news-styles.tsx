import { Box, styled, Typography } from "@mui/material";

export const NewsContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  height: "100%",
  width: "100%",
}));
export const NewsWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
  padding: "12px",
  width: "100%",
  fontFamily: "Montserrat",
}));
export const NewsBox = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  justifyContent: "space-between",
  alignItems: "center",
  textAlign: "center",
  paddingTop: "1rem",
}));
export const NewsTitle = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  fontSize: "22px",
  fontWeight: "600",
}));
export const NewsLabel = styled(Box)(({ theme }) => ({
  display: "flex",
  fontSize: "16px",
  fontWeight: "500",
  alignItems: "center",
  color: theme.palette.secondary.main,
}));
export const NewsCard = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  width: "100%",
  paddingTop: "8px",
  gap: "2rem",
}));
export const NewsData = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "5px",
}));
export const NewsSubtitles = styled(Box)(() => ({
  display: "flex",
  gap: "5px",
  color: "#707070",
  fontSize: "12px",
}));
export const NewsText = styled(Typography)(() => ({

  fontSize: "14px",
  fontWeight: "400",
  fontFamily: "Montserrat",
  display: "-webkit-box",
  overflow: "hidden",
  "-webkit-line-clamp": "3",
  "-webkit-box-orient": "vertical",
}));
