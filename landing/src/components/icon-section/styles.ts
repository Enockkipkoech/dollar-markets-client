import { Box, styled } from "@mui/material";

export const IconSectionContainer = styled(Box)(() => ({
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#131316",
  position: "relative",
  padding: "20px",
}));

export const IconSectionWrapper = styled(Box)(() => ({
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gridGap: "20px",
  width: "100%",
  height: "auto",
}));

export const IconCover = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "auto",
  gap: "10px",
  color: "#fff",
  
  h1: {
    fontSize: "10px",
    margin: "0",
    textAlign: "center",
    fontFamily: "DM Sans",
    fontWeight: 700,
    color: "var(--Color-Grey-50, #F9FAFB)",
    height: "34px",
  },
}));

export const IconBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "48px",
  height: "48px",
  borderRadius: "8px",
  flexGrow: 1,
 background: "rgba(55, 65, 81, 0.20)",
}));

export const IconImage = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  height: "100%",
  alignItems: "center",
  justifyContent: "center",
}));

export const WBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "90px",
  height: "120px",
  border: "1px solid #27282B",
  borderRadius: "8px",
  background: "#131316",
}));
