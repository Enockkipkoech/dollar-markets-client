import React from "react";
import { Box, ClickAwayListener, Typography, styled } from "@mui/material";
import Image from "next/image";

interface SuccessCardPaymentProps {
  onClose: () => void;
  successMessage?: string;
}

const SuccessCardPayment: React.FC<SuccessCardPaymentProps> = ({
  onClose,
  successMessage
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
        justifyContent: "center"
      }}
    >
      <ClickAwayListener onClickAway={onClose}>
        <InnerBoxWrapper>
          <img src="/CloseIcon.svg" alt="close icon" onClick={onClose} className="img" />

          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Image
              src="/guides/success.svg"
              width={46}
              height={46}
              alt="success icon"
            />
          </Box>
          <Typography
            sx={{
              color: "#575B66",
              fontFamily: "DM Sans",
              fontSize: "18px",
              fontWeight: "700"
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
  width: "345px",
  height: "215px",
  backgroundColor: "#131316",
  borderRadius: "16px",
  fontFamily: "Inter",
  padding: "0 5px",
  ".img": {
    position: "absolute",
    right: "20px",
    top: "20px",
    cursor: "pointer"
  },
  span: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#575B66",
    marginTop: "10px",
    textAlign: "center",
    letterSpacing: "1px"
  },
  ".transaction-id": {
    fontSize: "12px",
    fontWeight: "300",
    color: "#6C6C6C",
    display: "flex",
    alignItems: "center",
    svg: {
      marginLeft: "5px",
      cursor: "pointer"
    }
  }
}));
