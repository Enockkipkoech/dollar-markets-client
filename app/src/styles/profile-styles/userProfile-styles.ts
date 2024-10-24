import { Box, styled } from "@mui/material";

export const ProfileContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: "2rem",
}));

export const UserAvator = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#D6FC3E",
  borderRadius: "50%",
  padding: "15px",
}));
