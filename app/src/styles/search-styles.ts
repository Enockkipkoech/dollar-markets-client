import { Box, styled } from "@mui/material";
import { ButtonHTMLAttributes } from "react";

interface TabButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export const SearchContainer = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "100%",
  paddingTop: "2px",
  fontFamily: "Montserrat"
}));

export const SearchWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  padding: "1rem",
  position: "relative"
}));

export const SearchBox = styled(Box)(() => ({
  position: "relative",
  width: "100%",
  height: "3rem",
  display: "flex",
  alignItems: "center",
  gap:"2rem",
}));

export const SearchBar = styled("input")(() => ({
  width: "100%",
  height: "100%",
  padding: "0.5rem 2.5rem 0.5rem 3rem",
  borderRadius: "10px",
  fontFamily: "Montserrat",
  background: "#212126",
  border: "none",
  outline:"none",
  color:"#9CA3AF",
  "::placeholder": {
    fontSize: "13px",
    color: "#9CA3AF"
  }
}));

export const SearchIconLeft = styled("img")(() => ({
  position: "absolute",
  top: "50%",
  left: "0.75rem",
  transform: "translateY(-50%)",
  width: "1.5rem",
  height: "1.5rem",
  color:"#9CA3AF"
}));

export const SearchIconRight = styled("img")(() => ({
  position: "absolute",
  top: "50%",
  right: "0.75rem",
  transform: "translateY(-50%)",
  width: "1.5rem",
  height: "1.5rem"
}));

export const FeedCategoryTitle = styled(Box)(() => ({
  fontFamily: "Montserrat",
  fontSize: "18px",
  fontWeight: 700,
  marginTop: "1rem",
  color: "#1E2D7C"
}));

export const TabContainer = styled(Box)(() => ({
  display: "flex",
  padding: "1rem 0",
  overflow: "auto",
  "::-webkit-scrollbar": {
    width: 0,
    height: 0
  }
}));

export const TabButton = styled("button", {
  shouldForwardProp: (prop) => prop !== "active"
})<TabButtonProps>(({ active }) => ({
  fontFamily: "Montserrat",
  fontSize: "12px",
  fontWeight: 600,
  marginRight: "12px",
  textTransform: "capitalize",
  padding: "1rem 1.2rem",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  backgroundColor: active ? "#175CE1" : "rgba(23, 92, 225, 0.3)",
  color: active ? "#fff" : "#175CE1",
  width: "auto",
  whiteSpace: "nowrap"
}));

export const ContentBox = styled(Box)(() => ({
  padding: "1rem",
  border: "1px solid #ccc",
  borderRadius: "5px",
  marginTop: "1rem"
}));
