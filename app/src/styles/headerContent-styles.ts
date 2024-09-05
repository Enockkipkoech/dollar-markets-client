import { Box, styled } from "@mui/material";

export const HeaderContentContainer = styled(Box)(() => ({
  display: "flex",
}));

export const HeaderContentWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "1.5rem",
}));

export const HeaderContentTitle = styled(Box)(() => ({
  fontFamily: "DM Sans",
  fontWeight: 700,
  fontSize: "32px",
  color: "#F9FAFB",
  lineHeight: "52.08px",
}));

export const HeaderContentSubtitle = styled(Box)(() => ({
  fontFamily: "DM Sans",
  fontWeight: 400,
  fontSize: "16px",
  color: "#F9FAFB",
}));

export const HeaderContentNumbers = styled(Box)(() => ({
  display: "flex",
  gap: "1rem",
  justifyContent: "space-around",
  padding: "12px",
}));

export const HeaderContentCard = styled(Box)(() => ({
  width: "100%",
  height: "166px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "0 2rem",
  background: "#18181C",
  borderRadius: "15px",
  marginBottom: "2rem",
}));

export const CopyStepsContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "1.5rem",
}));

export const CopyStepsTitle = styled(Box)(() => ({
  fontFamily: "DM Sans",
  fontWeight: 700,
  fontSize: "18px",
  color: "#F9FAFB",
  lineHeight: "27px",
}));

export const CopyStepsCard = styled(Box)(() => ({
  width: "100%",
  height: "102px",
  display: "flex",
  alignItems: "center",
  padding: "10px",
  background: "#18181C",
  borderRadius: "8px",
  gap: "1rem",
}));

export const CopyCardSubtitle = styled(Box)(() => ({
  fontFamily: "DM Sans",
  fontWeight: 700,
  fontSize: "16px",
  color: "#F9FAFB",
  lineHeight: "20px",
}));

export const CopyCardText = styled(Box)(() => ({
  fontFamily: "DM Sans",
  fontWeight: 400,
  fontSize: "12px",
  color: "#A1A1A299",
  lineHeight: "20px",

}));
