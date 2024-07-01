import styled from "@emotion/styled";
import { Box, Button } from "@mui/material";

export const ManagePassword = styled(Box)({
  display: "flex",
  flexDirection: "column",

  width: "100%",
  height: "100%",
  padding: "20px",
  backgroundColor: "#212126",

  h1: {
    fontFamily: "DM Sans",
    fontSize: "32px",
    fontWeight: "700",
    color: "#FFFFFF",
    display: "flex",
    alignItems: "left",
  },

  div: {
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    color: "black !important",
    height: "40%",
    alignItems: "center",
    justifyContent: "center",
  },

  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #D6FC3E",
    borderWidth: 0,
    width: "100%",
    ":hover": {
      border: "1px solid #D6FC3E",
    },
    ":active": {
      border: "1px solid #D6FC3E",
    },
  },

  button: {
    textTransform: "none",
    width: "90%",
    height: "48px",
    backgroundColor: "#D6FC3E",
    color: "#000000",
    bottom: "20px",
    borderRadius: "25px",
    fontFamily: "DM Sans, sans-serif",
    fontWeight: 400,
    fontSize: "16px",
    cursor: "pointer",
    ":hover": {
      backgroundColor: "#D6FC3E",
      color: "#000000",
    },
  },
});

export const LockStyleTopWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto",
  p: {
    textAlign: "center",
    color: "#FFFFFF",
  },
}));

export const Wrapper = styled(Box)({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100vh",
  left: "50%",
  transform: " translateX(-50%)",

  "@media (min-width: 600px)": {
    width: "390px",
  },
  "@media (max-width: 599px)": {
    width: "100vw",
  },
});
