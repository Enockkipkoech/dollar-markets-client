import React from "react";
import { Box, Typography, styled } from "@mui/material";

interface CommonButtonProps {
  text: string;
  onClick?: () => void;
}

const CommonCardBox = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#175CE1",
  borderRadius: "10px",
  width: "100%",
  height: "50px",
  marginTop: "1rem",
  cursor: "pointer"
}));

const CommonText = styled(Typography)(() => ({
  fontSize: "12px",
  fontWeight: "500",
  fontFamily: "Montserrat",
  color: "#fff",
  textTransform: "uppercase",
  letterSpacing: "1px",
}));

const CommonButton: React.FC<CommonButtonProps> = ({ text, onClick }) => {
  return (
    <CommonCardBox onClick={onClick}>
      <CommonText>{text}</CommonText>
    </CommonCardBox>
  );
};

export default CommonButton;
