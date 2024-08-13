import styled from "@emotion/styled";
import { Box } from "@mui/material";

export const ManagePassword = styled(Box)({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100%",
  padding: "25px",
  backgroundColor: "#131316",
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
    color: "black !important",
    height: "40%",
    alignItems: "center",
    justifyContent: "center",
  },

  button: {
    textTransform: "none",
    width: "90%",
    height: "50px",
    backgroundColor: "#D6FC3E",
    border: "1px solid #D6FC3E",
    color: "#000000",
    bottom: "20px",
    borderRadius: "25px",
    fontFamily: "DM Sans, sans-serif",
    fontWeight: 700,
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
  gap: "22px",
  p: {
    textAlign: "center",
    color: "#FFFFFF",
    fontWeight: 700,
    fontFamily: "Montserrat",
    width: "90%",
  },
}));

export const Wrapper = styled(Box)({
  // position: "relative",
  display: "flex",
  flexDirection: "column",
  // width: "100%",
  height: "100vh",
  background: "rgba(19, 19, 22, 1);",

  // left: "50%",
  // transform: " translateX(-50%)",
  "@media (min-width: 600px)": {
    width: "390px",
  },
  "@media (max-width: 599px)": {
    width: "100vw",
  },
});

export const PasswordInputWrapper = styled(Box)({
  width: "90%",
  display: "flex",
  flexDirection: "column",
  alignItems: "left",
  gap: "12px",
  label: {
    fontFamily: "DM Sans, sans-serif",
    fontSize: "14px",
    fontWeight: 400,
    letterSpacing: "-0.02em",
    textAlign: "right",
    color: "#575B66",
    textAlignLast: "start",
    width: "100%",
  },
  input: {
    width: "100%",
    height: "60px",
    borderRadius: "70px",
    padding: "15px",
    outline: "none",
    border: "1px solid #575B66",
    color: "#a4acbf",
    fontSize: "16px",
    fontWeight: "bold",
    justifyContent: "center",
    fontFamily: "DM Sans, sans-serif",
    background: "#1e1e24",
    "&:focus": {
      border: "2px solid #a4acbf",
    },
  },
});
