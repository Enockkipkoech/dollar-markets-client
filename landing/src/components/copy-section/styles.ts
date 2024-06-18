import { Box, Button, styled } from "@mui/material";

export const CopySectionContainer = styled(Box)(() => ({
  width: "100%",
  height: "669px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  position: "relative",
  padding: "20px",
}));
export const OverLayer = styled(Box)(() => ({
  position: "absolute",
  top: "0",
  display: "flex",
  width: "100%",
  height: "100%",
  opacity: "0.7",
  zIndex: 2,
  background:
    " linear-gradient(180deg, rgba(28, 31, 31, 0.2) 53.74%, #1C1F1F 100%)",
}));

export const CopySectionWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
  height: "669px",
  gap: "20px",
  padding: "15% 0",
}));

export const CopyTitle = styled(Box)(() => ({
  width: "100%",
  height: "auto",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "31px",
  color: "#FFFFFF",
  fontFamily: "Arial",
  h2: {
    color: "#D6FC3E",
    fontFamily: "Arial",
    fontSize: "31px",
    marginLeft: "10px",
  },
}));

export const CopyContent = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
}));

export const CopyItem = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
}));

export const CopyNumber = styled(Box)(() => ({
  fontSize: "18px",
  color: "#D6FC3E",
  fontFamily: "DM Sans",
  fontWeight: "700",
}));

export const CopyLabel = styled(Box)(() => ({
  fontSize: "12px",
  color: "#FFFFFF",
  fontFamily: "DM Sans",
  fontWeight: "700",
}));

export const CopyWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  width: "100%",
  height: "auto",
  justifyContent: "space-around",
}));

export const CopyImage = styled(Box)(() => ({
  position: "absolute",
  display: "flex",
  width: "100%",
  height: "auto",
  alignItems: "center",
  justifyContent: "center",
  opacity: "0.7",
  zIndex: 1,
  bottom: "0",
  img: {
    width: "100%",
    height: "auto",
  },
}));

export const CopyBtn = styled(Button)(() => ({
  textTransform: "none",
  width: "90%",
  height: "48px",
  backgroundColor: "#D6FC3E",
  color: "#000000",
  position: "absolute",
  bottom: "20px",
  borderRadius: "25px",
  fontFamily: "DM Sans",
  fontWeight: "400",
  fontSize: "16px",
  cursor: "pointer",
  zIndex: 4,
  ":hover": {
    backgroundColor: "#D6FC3E",
    color: "#000000",
  },
}));
