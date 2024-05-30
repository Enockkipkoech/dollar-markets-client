import React from "react";
import { Box, ClickAwayListener, styled } from "@mui/material";
import { RedButton, WhiteButton } from "@/styles/Buttons";
import CloseIcon from "@mui/icons-material/Close";

interface OptOutModalProps {
  onClose: () => void;
  optOutMessage?: string;
}

const OptOutModal: React.FC<OptOutModalProps> = ({
  onClose,
  optOutMessage,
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
          <CloseIcon
            sx={{ color: "#E73F3F", fontSize: "25px" }}
            className="closeIcon"
            onClick={onClose}
          />
          <img src="/Exclamation.svg" alt="!" />
          <header>Opt Out</header>
          <span className="OptOutMessage">{optOutMessage}</span>
          <RedButton
            sx={{
              margin: "20px 0 15px 0",
              fontWeight: "600",
            }}
          >
            Confirm
          </RedButton>
          <WhiteButton
            sx={{
              padding: "0 !important",
              margin: "0",
              height: "auto",
              color: "rgb(0,0,0,0.7)",
              background: "transparent",
              fontWeight: "400",
              fontFamily: "Inter",
              fontSize: "14px",
            }}
            onClick={onClose}
          >
            cancel
          </WhiteButton>
        </InnerBoxWrapper>
      </ClickAwayListener>
    </Box>
  );
};

export default OptOutModal;

const InnerBoxWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  // justifyContent: "center",
  position: "relative",
  width: "330px",
  minHeight: "215px",
  backgroundColor: "#FFFFFF",
  borderRadius: "16px",
  fontFamily: "Inter",
  padding: "30px 50px 20px 50px",
  ".closeIcon": {
    position: "absolute",
    right: "15px",
    top: "15px",
    cursor: "pointer",
  },
  header: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#E73F3F",
  },
  ".OptOutMessage": {
    fontSize: "14px",
    fontWeight: "400",
    color: "#393939",
    marginTop: "10px",
    textAlign: "center",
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
