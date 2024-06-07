import { Box, styled } from "@mui/material";
interface BackgroundSectionProps {
  backgroundImageUrl: string;
}
export const SingleFeedContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  position: "relative",
  height: "100%",
  width: "100%",
}));
// bg image should be a prop since it is changing
export const BackgroundSection = styled(Box)<BackgroundSectionProps>(({ backgroundImageUrl }) => ({
  height: "50vh",
  backgroundImage: `url(${backgroundImageUrl})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  width: "100%"
}));

export const Chevron = styled("img")(() => ({
  position: "absolute",
  top: "20px",
  left: "20px",
  width: "30px",
  height: "24px",
  zIndex: 2,
  cursor: "pointer"
}));

export const SingleWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  flexGrow: 1,
  justifyContent: "flex-end",
  backgroundColor: "rgba(255, 255, 255)",
  borderTopLeftRadius: "19px",
  borderTopRightRadius: "19px",
  marginTop: "-20px",
  zIndex: 1,
  position: "relative",
  paddingTop: "20px",
}));

export const SingleContent = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  backgroundColor: "rgba(255, 255, 255,)",
  width: "100%",
  height: "100%",
  borderTopLeftRadius: "19px",
  borderTopRightRadius: "19px",
  padding: "15px 17px 1px 17px",
  position: "absolute",
  // bottom: "0"
}));

export const SingleFeedTitle = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  fontFamily: "Montserrat",
  fontSize: "22px",
  fontWeight: "700",
  color: "#175CE1",
  paddingTop: "1rem",
  gap: "10px"
}));
export const SingleFeedDetails = styled(Box)(() => ({
  display: "flex",
  gap: "15px",
  fontFamily: "Montserrat",
  padding: "12px 0"
}));

export const FeedDetails = styled(Box)(() => ({
  display: "flex",
  gap: "5px",
  fontFamily: "Montserrat",
  fontSize: "11px",
  justifyContent: "center",
  alignItems: "center"
}));
export const FeedData = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  fontFamily: "Montserrat",
  gap: "8px",
  padding: "1rem 0"
}));
export const FeedDataTitle = styled(Box)(() => ({
  display: "flex",
  gap: "5px",
  fontFamily: "Montserrat",
  fontSize: "15px",
  fontWeight: "600"
}));
export const FeedText = styled(Box)(() => ({
  display: "flex",
  gap: "5px",
  fontFamily: "Montserrat",
  fontSize: "13px",
  fontWeight: "500",
  height: "15vh",
  overflow: "auto"
}));

export const FeedSocials = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  fontFamily: "Montserrat",
  padding: "10px 0 10px 0"
}));
