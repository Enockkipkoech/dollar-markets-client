import React, { useState } from "react";
import {
  Box,
  Button,
  SwipeableDrawer,
  Typography,
  styled,
} from "@mui/material";
import { FlexRowItems } from "@/styles/account-styles";
import { CustomTextField } from "../textFields/textFields";
import { BlueButton } from "@/styles/Buttons";

interface ConfirmWithDrawModalProps {
  onClose: () => void;
  onOpen: () => void;
  onSuccessfulWithdrawal: () => void;
  isConfirmWithdrawModalOpen: boolean;
  setIsConfirmWithdrawModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  withdrawalAmount: string | number;
  setWithdrawalAmount: React.Dispatch<React.SetStateAction<string | number>>;
}

const ConfirmWithDrawModal: React.FC<ConfirmWithDrawModalProps> = ({
  onClose,
  onOpen,
  onSuccessfulWithdrawal,
  isConfirmWithdrawModalOpen,
  setIsConfirmWithdrawModalOpen,
  withdrawalAmount,
  setWithdrawalAmount,
}) => {
  return (
    <SwipeableDrawer
      anchor="bottom"
      open={isConfirmWithdrawModalOpen}
      onClose={onClose}
      onOpen={onOpen}
<<<<<<< HEAD
=======
      disableSwipeToOpen={true}
>>>>>>> 6ab19061a8cd091bcc1369eedfe96e56ee1da6e4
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
        <header>Withdraw</header>
        <p>Initiate withdrawal process from your savings account.</p>
        <InputFieldBox>
          <label>Amount (Kes)</label>
          <FlexRowItems sx={{ height: "48px", mt: "10px" }}>
            <CustomTextField
              placeholder="Enter amount"
              type="number"
              value={withdrawalAmount}
              onChange={(e) => setWithdrawalAmount(e.target.value)}
              variant="outlined"
              sx={{
                ".MuiInputBase-root": {
                  borderTopRightRadius: "0px !important",
                  borderBottomRightRadius: "0px !important",
                  height: "100%",
                },
              }}
            />
            <InputButton>Max</InputButton>
          </FlexRowItems>
        </InputFieldBox>
        <BlueButton sx={{ mt: "60px" }} onClick={onSuccessfulWithdrawal}>
          Withdraw
        </BlueButton>
        <CancelButton onClick={onClose}>Cancel</CancelButton>
      </InnerDrawer>
    </SwipeableDrawer>
  );
};

export default ConfirmWithDrawModal;

const InnerDrawer = styled(Box)(() => ({
  position: "relative",
  height: "448px",
  overflow: "auto",
  color: "black",
  borderTopLeftRadius: "30px",
  borderTopRightRadius: "30px",
  padding: "30px !important",
  fontFamily: "Inter",

  img: {
    position: "absolute",
    right: "30px",
    top: "30px",
    cursor: "pointer",
  },
  header: {
    fontSize: "28px",
    fontWeight: "600",
    color: "#000000",
  },
  p: {
    marginTop: "10px",
    ontSize: "14px",
    fontWeight: "400",
    color: "#415156",
  },
}));

const InputFieldBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  marginTop: "20px",
  label: {
    fontFamily: "Roboto",
    fontSize: "10px",
    fontWeight: "400",
    color: "#0C0B0B",
  },
}));

const InputButton = styled(Button)(() => ({
  textTransform: "none",
  width: "91px",
  height: "100%",
  background: "#F0F0F0",
  color: "#415156",
  borderTopLeftRadius: "0px",
  borderBottomLeftRadius: "0px",
  borderTopRightRadius: "10px",
  borderBottomRightRadius: "10px",
  borderTop: "1px solid #DCD9CE",
  borderRight: "1px solid #DCD9CE",
  borderBottom: "1px solid #DCD9CE",
  borderLeft: "none",

  ":hover": {
    background: "#F0F0F0",
  },
}));

const CancelButton = styled(Button)(() => ({
  textTransform: "none",
  fontFamily: "Inter",
  fontSize: "14px",
  fontWeight: "400",
  color: "#000000B2",
  marginTop: "20px",
  background: "transparent",
  position: "relative",
  left: "50%",
  transform: "translateX(-50%)",
  ":hover": {
    background: "transparent",
  },
}));
