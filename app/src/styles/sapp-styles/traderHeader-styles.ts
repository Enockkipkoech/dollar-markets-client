import { Box, Typography, styled } from "@mui/material";

export const TraderContainer = styled(Box)(() => ({
  display: "flex",
  height: "100%",
  width: "100%",
  fontFamily: "DM Sans",
  flexDirection: "column",
  gap: "1rem",
  paddingBottom: "15px",
}));

export const TraderHeader = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "15px",
}));

export const TraderTitle = styled(Typography)(() => ({
  display: "flex",
  alignItems: "center",
  fontWeight: 600,
  fontSize: "20px",
  fontFamily: "DM Sans",
  gap: "7px",
}));

export const TraderCards = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  borderRadius: "8px",
  padding: "10px 0",
  background: "#18181C",
}));

export const TraderCard = styled(Box)(() => ({
  display: "flex",
  padding: "12px",
  borderRadius: "8px",
  background: "#212126",
  width: "100%",
  justifyContent: "space-between",
}));

export const TraderInfo = styled(Box)(() => ({
  display: "flex",
  gap: "10px",
}));

export const TraderTagsContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
}));

export const TopTags = styled(Box)(() => ({
  display: "flex",
  gap: "10px",
  width: "100%",
  overflow: "auto",
}));

export const TagName = styled(Box)(() => ({
  background: "#212126",
  padding: "5px 10px",
  borderRadius: "50px",
  color: "#575B66",
  fontSize: "12px",
  fontWeight: 400,
  cursor: "pointer",
  transition: "background 0.3s ease, color 0.3s ease",

  "&:hover": {
    background: "#575B66",
    color: "#FFFFFF",
  },
}));

export const TrendingTagCard = styled(Box)(() => ({
  display: "flex",
  background: "#18181C",
  borderRadius: "8px",
  flexDirection: "column",
  padding: "17px 15px",
  gap: "10px",
}));

export const SquadsContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
}));

export const SquadTitle = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  fontWeight: 400,
  fontSize: "18px",
    fontFamily: "DM Sans",
}));

export const SquadCards = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  background: "#18181C",
  padding: "13px 15px",
  gap: "14px",
  borderRadius: "8px",
}));

export const SquadCard = styled(Box)(() => ({
  display: "flex",
  background: "#212126",
  borderRadius: "8px",
  width: "100%",
  justifyContent: "space-between",
  padding: "15px",
  alignItems: "center",
}));

export const BtnJoin = styled(Box)(() => ({
  display: "flex",
  border: "1px solid #575B66",
  borderRadius: "3px",
  color: "#575B66",
  fontWeigt: 400,
  fontSize: "12px",
  alignItems: "center",
  justifyContent: "center",
  padding: "4px 20px",
  fontFamily: "DM Sans",
}));

export const TradeOffCard = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  background: "#212126",
  borderRadius: "8px",
  cursor: "pointer",
}));

export const StateCard = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "1rem",
  padding: "15px",
  background: "#18181C",
  borderRadius: "10px",
}));

export const StateCardHeader = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  width: "100%",
  alignItems: "center",
}));
