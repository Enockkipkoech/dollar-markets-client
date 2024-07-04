import { Box, Button, styled } from "@mui/material";
import { keyframes } from "@emotion/react";

const launchAnimation = keyframes`
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(-300px);
  }
`;

export const ModalOverlay = styled(Box)({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.9)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
  height: "auto",
});

export const ModalContent = styled(Box)({
  position: "absolute",
  background: "#212126",
  borderRadius: "16px",
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "345px",
  height: "278px",
  gap: "20px",
  h2: {
    color: "#FFFFFF",
    fontSize: "24px",
    fontWeight: "400",
    fontFamily: "DM Sans",
    textAlign: "center",
  },
});

export const InstallBtn = styled(Button)(() => ({
  backgroundColor: "#D6FC3E",
  border: "none",
  textTransform: "none",
  width: "300px",
  height: "48px",
  color: "#000000",
  borderRadius: "25px",
  fontFamily: "DM Sans",
  fontWeight: "400",
  fontSize: "16px",
  cursor: "pointer",
  ":hover": {
    backgroundColor: "#D6FC3E",
  },
}));

export const CloseButton = styled(Button)({
  position: "absolute",
  top: "0",
  right: "12px",
  background: "none",
  border: "none",
  fontSize: "24px",
  color: "#F4F5F7",
  cursor: "pointer",
  padding: "5px",
  minWidth: "auto",
  "&:hover": {
    background: "rgba(255, 255, 255, 0.1)",
  },
});

interface RocketImgProps {
  launch: boolean;
}

export const RocketImg = styled("img")<RocketImgProps>(({ launch }) => ({
  transition: "transform 2s ease-in-out",
  transform: launch ? "translateY(-300px)" : "translateY(0)",
}));


