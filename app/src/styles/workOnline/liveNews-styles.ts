import { Box, styled } from "@mui/material";
import Image from "next/image";

export const WorkOnlineContainer = styled(Box)(() => ({
  display: "flex",
  width: "100%",
}));

export const WorkOnlineWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  padding: "5px 10px",
  fontFamily: "Montserrat",
  width: "100%",
  gap: "5px",
}));

export const WorkOnlineBox = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
}));

export const WorkOnlineTitle = styled(Box)(() => ({
  color: "#111111",
  fontSize: "18px",
  fontWeight: 700,
}));

export const WorkOnlineSort = styled(Box)(() => ({
  color: "#242424",
  fontWeight: 400,
  fontSize: "12px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
}));

export const WorkOnlineCards = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  height: "100%",
}));

export const WorkOnlineCard = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  borderRadius: "10px",
  border: "1px solid #CCCCCC",
}));

export const CardData = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  padding: "15px",
}));

export const ImageWrapper = styled(Box)`
  width: 100%;
  height: auto;
  position: relative;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  overflow: hidden;
`;

export const NewsHeader = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  width: "100%",
  height: "auto",
}));

export const NewsSubtitle = styled(Box)(() => ({
  fontSize: "12px",
  color: "#242424",
}));

export const NewsUpdate = styled(Box)(() => ({
  display: "flex",
  gap: "10px",
  justifyContent: "center",
  alignItems: "center",
}));

export const IconWrapper = styled(Box)`
  position: relative;
  width: 50px;
  height: 35px;
`;

export const FollowBtn = styled(Box)(() => ({
  display: "flex",
  border: "1px solid #CCCCCC",
  color: "#2B2B2B",
  borderRadius: "3px",
  fontSize: "9px",
  padding: "2px 10px",
  justifyContent: "center",
  alignItems: "center",
  height: "22px"
}));

export const MainNews = styled(Box)(() => ({
  display: "flex",
  fontWeight: 700,
  fontSize: "20px",
  lineHeight: "26px",
  padding: "10px 0 15px 0",
  color: "#242424",
}));

export const NewsSocials = styled(Box)(() => ({
  display: "flex",
}));
