import React from "react";
import { Box } from "@mui/material";
import { keyframes } from "@emotion/react";
import { useTheme } from "@mui/material/styles";
const scaleAnimation = keyframes`
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.5);
  }
`;

const LoadingOverlay = () => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: theme.palette.background.default, // Semi-transparent white background
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000, // Ensure the overlay is on top
      }}
    >
      <Box
        component="img"
        src="/Logo.svg"
        alt="App Logo"
        sx={{
          width: 100,
          height: 100,
          animation: `${scaleAnimation} 2s infinite`,
        }}
      />
    </Box>
  );
};

export default LoadingOverlay;
