import { Box, SwipeableDrawer, styled } from "@mui/material";
import React from "react";
import { CustomTextField } from "../textFields/textFields";
import { BlueButton } from "@/styles/Buttons";
import { InnerDrawer } from "@/styles/common-styles";

interface CopyTraderProps {
  isCopyTraderModalOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  copyTradingAmount: string;
  setCopyTradingAmount: React.Dispatch<React.SetStateAction<string>>;
  setIsTraderCopied: React.Dispatch<React.SetStateAction<boolean>>;
}

const CopyTraderModal: React.FC<CopyTraderProps> = ({
  isCopyTraderModalOpen,
  onClose,
  onOpen,
  copyTradingAmount,
  setCopyTradingAmount,
  setIsTraderCopied,
}) => {
  const handleCopyTrading = () => {
    setIsTraderCopied(true);
  };

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={isCopyTraderModalOpen}
      onClose={onClose}
      onOpen={onOpen}
      disableSwipeToOpen={true}
      ModalProps={{
        keepMounted: true,
      }}
      sx={{
        ".MuiDrawer-paper": {
          borderTopLeftRadius: "30px",
          borderTopRightRadius: "30px",
        },
      }}
    >
      <InnerDrawer>
        <img src="/CloseIcon.svg" alt="close icon" onClick={onClose} />
        <header>Start Copy-Trading</header>
        <p>Onboard to trade</p>
        <label>Phone Number</label>
        <CustomTextField
          placeholder="Enter amount"
          type="number"
          value={copyTradingAmount}
          onChange={(e) => setCopyTradingAmount(e.target.value)}
          sx={{
            width: "100%",
          }}
        />

        <BlueButton
          sx={{
            margin: "60px 0 0 0",
            ":hover": {
              background: "#1D6FF2",
            },
          }}
          onClick={handleCopyTrading}
        >
          Copy Trade now
        </BlueButton>
        <BlueButton
          sx={{
            margin: "10px 0 0 0",
            color: "rgb(0,0,0,0.7)",
            background: "transparent",
            fontWeight: "400",
          }}
          onClick={onClose}
        >
          cancel
        </BlueButton>
      </InnerDrawer>
    </SwipeableDrawer>
  );
};

export default CopyTraderModal;
