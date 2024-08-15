import { Box, Button, keyframes, styled } from "@mui/material";

const pulse = keyframes`
  0% {
    transform: scale(1);
    box-shadow: #D6FC3E 0px 0px 10px;
  }
  50% {
    transform: scale(1.1);
    box-shadow: #D6FC3E 0px 0px 15px;
  }
  100% {
    transform: scale(1);
    box-shadow: #D6FC3E 0px 0px 10px;
  }
`;

export const NavbarComponent = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  position: "sticky",
  padding: "20px",
  background: "#000",
  gap: "20px",
  left: "50%",
  transform: " translateX(-50%)",
  top: "0",
  zIndex: 1000,

  "@media (min-width: 600px)": {
    width: "390px",
  },
  "@media (max-width: 599px)": {
    width: "100vw",
    left: "0",
    transform: "none",
  },
}));

export const NavbarLogo = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  color: "#fff",

  "& .text-box": {
    display: "flex",
    flexDirection: "column",
    fontFamily: "DM Sans",

    h1: {
      fontSize: "14px",
      fontWeight: "700",
      color: "#F4F5F7",
    },
    span: {
      fontSize: "12px",
      fontWeight: "500",
      color: "#D6FC3E",
    },
  },
}));

export const OpenButton = styled(Button)(() => ({
  textTransform: "none",
  fontSize: "14px",
  fontWeight: "400",
  color: "#000",
  fontFamily: "DM Sans",
  borderRadius: "16px",
  width: "72px",
  background: "#D6FC3E",
  animation: `${pulse} 1.5s ease infinite`,

  "&:hover": {
    color: "#fff",
  },

  "&:active": {
    color: "#fff",
  },
}));

export const SharedNavWrapper = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "10px",
  width: "100%",
}));
