import React from "react";
import { Box, ClickAwayListener, styled } from "@mui/material";
import CheckCircleSharpIcon from "@mui/icons-material/CheckCircleSharp";
import { BlueButton } from "@/styles/Buttons";

interface OrderCompletedModalProps {
  onClose: () => void;
  orderMessage?: string;
}

const OrderCompletedModal: React.FC<OrderCompletedModalProps> = ({
  onClose,
  orderMessage,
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
          <CheckCircleSharpIcon sx={{ color: "#60D669", fontSize: "64px" }} />
          <header>Order Completed!</header>
          <span>{orderMessage}</span>
          <BlueButton sx={{ borderRadius: "8px" }} onClick={onClose}>
            CLOSE
          </BlueButton>
        </InnerBoxWrapper>
      </ClickAwayListener>
    </Box>
  );
};

export default OrderCompletedModal;

const InnerBoxWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  // justifyContent: "center",
  position: "relative",
  width: "330px",
  minHeight: "215px",
  backgroundColor: "#18181C",
  borderRadius: "12px",
  fontFamily: "DM Sans",
  padding: "15px 30px",
  img: {
    position: "absolute",
    right: "20px",
    top: "20px",
    cursor: "pointer",
  },
  header: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#fff",
    marginTop: "15px",
    fontFamily: "DM Sans",
  },
  span: {
    fontSize: "10px",
    fontWeight: "400",
    color: "#575B66",
    marginTop: "5px",
    textAlign: "center",
    fontFamily: "DM Sans",
  },
}));
