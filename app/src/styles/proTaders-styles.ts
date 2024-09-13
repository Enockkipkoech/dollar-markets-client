import { Box, styled } from "@mui/material";

export const ProContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100%",
  justifyContent: "center",
  alignItems: "center",
  padding: "10px 0 2rem 0",
  fontFamily: "DM Sans",
  background: "#131316",
}));

export const ProWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "97%",
  gap: "1rem",
}));

export const ProTitle = styled(Box)(() => ({
  fontFamily: "DM Sans",
  fontSize: "18px",
  fontWeight: "400",
  color: "#fff",
}));

export const ProBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  padding: "10px 1px",
  borderRadius: "10px",
  background: "#18181C",
}));

export const ProCard = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "1rem",
}));

export const TopCard = styled(Box)(() => ({
  display: "flex",
  padding: "4px 10px",
  gap: "5px",
  width: "100%",
  justifyContent: "space-between",
  alignItems: "center",
}));

export const CardProfile = styled(Box)(() => ({
  display: "flex",
  borderRadius: "50%",
  overflow: "hidden",
}));

export const CardSubSection = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "3px",
}));

export const ProSubTitle = styled(Box)(() => ({
  display: "flex",
  fontFamily: "DM Sans",
  fontSize: "16px",
  fontWeight: "400",
  lineHeight: "20.83px",
  letterSpacing: "-2%",
  color: "#fff",
  width: "100%",
}));

export const CardValue = styled(Box)(() => ({
  display: "flex",
  color: "#0063F5",
  fontSize: "11px",
  fontWeight: "400",
  gap: "1rem",
  fontFamily: "DM Sans",
}));

export const CardRate = styled(Box)(() => ({
  display: "flex",
  color: "#16930C",
  borderRadius: "2px",
  backgroundColor: "#F0F0F0",
  padding: "1px 5px",
  alignItems: "center",
}));

export const ProBtn = styled(Box)(() => ({
  fontSize: "12px",
  borderRadius: "5px",
  color: "#fff",
  fontWeight: 500,
  background: "#232329",
  padding: "10px 2.2rem",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "DM Sans"
}));

export const RateCard = styled(Box)(() => ({
  padding: "2px 10px",
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
}));

export const GraphRate = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
}));

export const GraphData = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
}));

export const GraphValues = styled(Box)(() => ({
  display: "flex",
  fontSize: "11px",
  fontWeight: 400,
  gap: "5px",
  padding: "2px 0",
}));

export const GraphValue = styled(Box)(() => ({
  color: "#6C6C6C",
  fontFamily: "DM Sans",
  fontSize: "13px"
}));

export const TraderValueTitle = styled(GraphValue)(() => ({
  color: "#575B66",
  fontFamily: "DM Sans",
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "21px",
}));

export const TraderStats = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
}));
