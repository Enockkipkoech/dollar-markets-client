import { Box, styled } from "@mui/material";

export const MakeSectionContainer = styled(Box)({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  height: "auto",
  width: "100%",
  padding: "20px",
  backgroundColor: "#F4F5F7 30%",
});

export const MakeSectionWrapper = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "start",
  width: "100%",
  height: "100%",
  backgroundImage: "url('/circle.svg')",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
});

export const MakeBody = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  width: "100%",
  height: "auto",
});

export const MakeSectionTitle = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
  width: "100%",
  h1: {
    fontFamily: "DM Sans",
    fontSize: "32px",
    fontWeight: "700",
    color: "#FFFFFF",
  },
  span: {
    fontFamily: "DM Sans",
    fontSize: "32px",
    fontWeight: "700",
    color: "#D6FC3E",
  },
  p: {
    fontFamily: "DM Sans",
    fontSize: "12px",
    fontWeight: "400",
    color: "#FFFFFF",
  },
});

export const MakeGrid = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100%",
  gap: "10px",
  marginTop: "105%",
});

export const MakeCard = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: "8px",
  background: "#18181C",
  height: "150px",
  width: "167px",
});

export const MakeCardText = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100%",
  fontFamily: "DM Sans",
  fontSize: "18px",
  fontWeight: "700",
  color: "#FFFFFF",
  textAlign: "center",
  h2: {
    fontFamily: "DM Sans",
    fontSize: "18px",
    fontWeight: "700",
    color: "#FFFFFF",
  },
  span: {
    fontFamily: "DM Sans",
    fontSize: "18px",
    fontWeight: "700",
    color: "#D6FC3E",
  
  },
});

export const MakeArrow = styled(Box)({
  display: "flex",
  width: "14.5px",
  height: "7px",
  stroke: "#FFFFFF",
  strokeWidth: "1px",
  position: "absolute",
  marginTop: "90px",
  marginLeft: "100px",
});
