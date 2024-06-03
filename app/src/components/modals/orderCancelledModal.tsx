import React from "react";
import { Box, ClickAwayListener, styled } from "@mui/material";
import { BlueButton } from "@/styles/Buttons";
import ReportSharpIcon from "@mui/icons-material/ReportSharp";
import { useRouter } from "next/router";

interface OrderCancelledModalProps {
  onClose: () => void;
  cancelOrderMessage?: string;
}

const OrderCancelledModal: React.FC<OrderCancelledModalProps> = ({
  onClose,
  cancelOrderMessage,
}) => {
  const router = useRouter();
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
      {/* <ClickAwayListener onClickAway={onClose}> */}
        <InnerBoxWrapper>
          <ReportSharpIcon sx={{ color: "#0063F5", fontSize: "64px" }} />
          <header>Order Completed!</header>
          <span>{cancelOrderMessage}</span>
          <BlueButton
            sx={{ borderRadius: "4px" }}
            onClick={() => router.push("/instant-pay/ip2p")}
          >
            UNDERSTOOD
          </BlueButton>
        </InnerBoxWrapper>
      {/* </ClickAwayListener> */}
    </Box>
  );
};

export default OrderCancelledModal;

const InnerBoxWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  // justifyContent: "center",
  position: "relative",
  width: "330px",
  minHeight: "215px",
  backgroundColor: "#FFFFFF",
  borderRadius: "12px",
  fontFamily: "Montserrat",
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
    color: "#343A40",
    marginTop: "15px",
  },
  span: {
    fontSize: "10px",
    fontWeight: "400",
    color: "#6C757D",
    marginTop: "5px",
    textAlign: "center",
  },
}));
