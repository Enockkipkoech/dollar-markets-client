import React from "react";
import {  Button, TextField, Typography, Container } from "@mui/material";
import { styled } from "@mui/system";

const ParallaxText = styled(Typography)(({ theme }) => ({
  fontSize: "7rem",
  fontWeight: "bold",
  background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  fontFamily: "DM Sans",
  animation: "hueRotate 10s infinite",
  "@keyframes hueRotate": {
    "0%": {
      filter: "hue-rotate(0deg)",
    },
    "100%": {
      filter: "hue-rotate(360deg)",
    },
  },
}));

const FullPageContainer = styled(Container)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  color: "white",
  height: "100%",
});

const EmailInput = styled(TextField)({
  marginTop: "1rem",
  backgroundColor: "white",
  borderRadius: "4px",
});

const NotifyButton = styled(Button)({
  marginTop: "1rem",
  background: "linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)",
  color: "white",
});

const ComingSoon = () => {
  return (
    <FullPageContainer>
      <ParallaxText variant="h1">Coming Soon</ParallaxText>
      <Typography variant="h6" sx={{ mt: 2 }}>
        Enter your email to be notified when we launch
      </Typography>
      <EmailInput variant="outlined" placeholder="Enter your email" fullWidth />
      <NotifyButton variant="contained" fullWidth>
        Notify Me
      </NotifyButton>
    </FullPageContainer>
  );
};

export default ComingSoon;
