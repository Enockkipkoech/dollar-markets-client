import { Box, styled } from "@mui/material";

export const ProfileContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  padding: "5%",
  marginTop: "2rem",
  justifyContent: "center",
  alignItems: "center",
}));

export const UserAvator = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: "50%",
  border: "1px solid gray",
  width: "150px",
  height: "150px",
}));
