import { BlueButton } from "@/styles/Buttons";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import { Box, Button, Checkbox, SwipeableDrawer, styled } from "@mui/material";
import React from "react";

interface SavingsAccModalProps {
  isOpenSavingAccModal: boolean;
  onClose: () => void;
  onOpen: () => void;
  onSucess?: () => void;
}

const SavingsAccModal: React.FC<SavingsAccModalProps> = ({
  isOpenSavingAccModal,
  onClose,
  onOpen,
  onSucess,
}) => {
  return (
    <SwipeableDrawer
      anchor="bottom"
      open={isOpenSavingAccModal}
      disableSwipeToOpen={true}
      onClose={onClose}
      onOpen={onOpen}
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
      <InnerBoxWrapper>
        <img
          src="/CloseIcon.svg"
          alt="close icon"
          className="closeicon"
          onClick={onClose}
        />
        <header>Savings Account</header>
        <p>You are opening a savings lock account with dollar markets</p>
        <InputFieldBox sx={{ mt: "30px" }}>
          <FlexColumnItems sx={{ gap: "5px" }}>
            <h1>Account Name</h1>
            <input type="text" placeholder="Kes. 25, 500.00 " />
          </FlexColumnItems>
          <img src="/EditIcon.svg" alt="edit-icon" className="icon"/>
        </InputFieldBox>

        <InputFieldBox>
          <FlexColumnItems sx={{ gap: "5px" }}>
            <h1>Duration</h1>
            <input type="text" placeholder="6 Months" />
          </FlexColumnItems>
          <img src="/EditIcon.svg" alt="edit-icon" className="icon"/>
        </InputFieldBox>

        <FlexRowItems sx={{ gap: "4%" }}>
          <InputFieldBox sx={{ width: "48%" }}>
            <FlexColumnItems sx={{ gap: "5px" }}>
              <h1>Intrest</h1>
              <span>5%</span>
            </FlexColumnItems>
          </InputFieldBox>
          <InputFieldBox sx={{ width: "48%" }}>
            <FlexColumnItems sx={{ gap: "5px" }}>
              <h1>Amount after saving</h1>
              <span>26, 100.00</span>
            </FlexColumnItems>
          </InputFieldBox>
        </FlexRowItems>

        <FlexRowItems sx={{ mt: "20px" }}>
          <StyledCheckBox />
          <span className="checktext">
            I confirm that I have read the Agreement and Policy Notice and give
            my consent to the processing of my personal data, including
            biometrics, as described in this consent
          </span>
        </FlexRowItems>
        <BlueButton onClick={onSucess}>Open</BlueButton>
        <CancelButton onClick={onClose}>Cancel</CancelButton>
      </InnerBoxWrapper>
    </SwipeableDrawer>
  );
};

export default SavingsAccModal;

const InnerBoxWrapper = styled(Box)(() => ({
  position: "relative",
  height: "587px",
  overflow: "auto",
  color: "black",
  borderTopLeftRadius: "30px",
  borderTopRightRadius: "30px",
  padding: "30px !important",
  fontFamily: "Inter",

  ".closeicon": {
    position: "absolute",
    right: "30px",
    top: "30px",
    cursor: "pointer",
  },
  header: {
    fontSize: "28px",
    fontWeight: "600",
    color: "#000000",
    marginTop: "30px",
  },
  p: {
    marginTop: "10px",
    fontSize: "14px",
    fontWeight: "400",
    color: "#415156",
  },

  ".checktext": {
    fontFamily: "Inter",
    fontSize: "10px",
    fontWeight: "300",
    lineHeight: "16px",
    color: "#6C6C6C",
    marginLeft: "6px",
  },
}));

const InputFieldBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  height: "48px",
  width: "100%",
  background: "#F8F9FA",
  border: "0.5px dotted #DCD9CE",
  borderRadius: "4px",
  marginTop: "20px",
  padding: "8px 10px",

  ".icon": {
    cursor: "pointer",
    width: "14px",
    height: "14px",
  },

  h1: {
    fontSize: "10px",
    fontWeight: "300",
    color: "#6C6C6C",
  },

  input: {
    width: "100%",
    background: "transparent",
    border: "none",
    outline: "none",

    fontSize: "12px",
    fontWeight: "400",
    color: "#415156",
    "::placeholder": {
      color: "#415156",
    },
  },

  span: { fontSize: "12px", fontWeight: "400", color: "#415156" },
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

const StyledCheckBox = styled(Checkbox)(() => ({
  color: "#0063F5",
  padding: "0 !important",
  top: "-10px",

  "&.Mui-checked": {
    color: "#0063F5",
  },
}));
