import React from "react";
import { Box, ClickAwayListener, Typography, styled } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

interface SuccessCardPaymentProps {
  onClose: () => void;
  successMessage?: string;
}

const SuccessCardPayment: React.FC<SuccessCardPaymentProps> = ({
  onClose,
  successMessage,
}) => {
  return (
    <Box
      sx={{
        backdropFilter: "blur(1px)",
        backgroundColor: "#00000040", //#00000040
        display: "flex",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 102,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ClickAwayListener onClickAway={onClose}>
        <InnerBoxWrapper>
          <img src="/CloseIcon.svg" alt="close icon" onClick={onClose} />

          <Typography
            sx={{
              color: "#111111",
              fontFamily: "Montserrat",
              fontSize: "18px",
              fontWeight: "600",
            }}
          >
            Success
          </Typography>
          <span>{successMessage}</span>
        </InnerBoxWrapper>
      </ClickAwayListener>
    </Box>
  );
};

export default SuccessCardPayment;

const InnerBoxWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  position: "relative",
  width: "80%",
  height: "215px",
  backgroundColor: "#FFFFFF",
  borderRadius: "16px",
  fontFamily: "Inter",
  padding: "0 5px",
  img: {
    position: "absolute",
    right: "20px",
    top: "20px",
    cursor: "pointer",
  },
  span: {
    fontSize: "13px",
    fontWeight: "400",
    color: "#707070",
    marginTop: "10px",
    textAlign: "center",
    letterSpacing: "1px",
   
  },
  ".transaction-id": {
    fontSize: "12px",
    fontWeight: "300",
    color: "#6C6C6C",
    display: "flex",
    alignItems: "center",
    svg: {
      marginLeft: "5px",
      cursor: "pointer",
    },
  },
}));
