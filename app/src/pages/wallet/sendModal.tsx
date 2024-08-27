import Cancel from "@/components/notifications/error";
import Success from "@/components/notifications/success";
import { CustomTextField } from "@/components/textFields/textFields";
import { BlueButton } from "@/styles/Buttons";
import { InnerDrawer } from "@/styles/common-styles";
import { Box, ClickAwayListener, Modal, styled, useTheme } from "@mui/material";
import React, { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

interface SendModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: () => void;
  modalTitle?: string;
  number?: string;
  setNumber: React.Dispatch<React.SetStateAction<string>>;
  Amount?: string;
  setAmount: React.Dispatch<React.SetStateAction<string>>;
  ButtonTitle?: string;
  AddressLabel?: string;
  cancelText?: string;
}

const SendModal: React.FC<SendModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  modalTitle,
  number,
  setNumber,
  Amount,
  setAmount,
  ButtonTitle = "Continue",
  cancelText = "Cancel",
}) => {
  const theme = useTheme();

  const [successOpen, setSuccessOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit();
    }
    setSuccessOpen(true);
  };

  const handleSuccessClose = () => {
    setSuccessOpen(false);
    onClose();
  };

  const handleCancelClick = () => {
    setCancelOpen(true);
  };

  const handleCancelClose = () => {
    setCancelOpen(false);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <ClickAwayListener onClickAway={onClose}>
          <Box
            sx={{
              background: theme.palette.growMoneyBg.default,
              borderTopLeftRadius: "28px",
              borderTopRightRadius: "28px",
              position: "fixed !important",
              bottom: "4rem",
              zIndex: 1000,
              left: "50%",
              transform: "translateX(-50%)",

              "@media (min-width: 600px)": {
                width: "396px",
                left: "50%",
                transform: "translateX(-50%)",
              },
              "@media (max-width: 599px)": {
                width: "100vw",
                left: "0",
                transform: "none",
              },
            }}
          >
            <InnerDrawer>
              <img src="/CloseIcon.svg" alt="close icon" onClick={onClose} />
              <header
                style={{
                  paddingTop: "3rem",
                  color: theme.palette.primary.main,
                  fontFamily: "DM Sans",
                  fontSize: "1.2rem",
                }}
              >
                {modalTitle}
              </header>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  padding: "1rem 0",
                }}
              >
                <Box>
                  <label
                    style={{
                      margin: "2rem 0",
                      color: theme.palette.subTextColor.default,
                      fontFamily: "DM Sans",
                      paddingLeft: "3px",
                    }}
                  >
                    Enter Phone Number
                  </label>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      borderRadius: "14px",
                    }}
                  >
                      <PhoneInput
                        country="ke"
                        value={number}
                        onChange={(phone) => setNumber(phone)}
                        inputProps={{
                          style: {
                            height: "55px",
                            fontFamily: "DM Sans",
                            width: "100%",
                            border: "none",
                            backgroundColor:
                              theme.palette.inputFieldBackground.default,
                            borderRadius: "14px",
                            color: "#b4a0a0",
                          },
                        }}
                      />
                  </Box>
                </Box>
                <Box>
                  <label
                    style={{
                      margin: "2rem 0",
                      color: theme.palette.subTextColor.default,
                      fontFamily: "DM Sans",
                      paddingLeft: "3px",
                    }}
                  >
                    Min Amount 1 (USD)
                  </label>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      height: "55px",
                      width: "100%",
                    }}
                  >
                    <CustomTextField
                      placeholder="87,000"
                      value={Amount}
                      onChange={(e) => setAmount(e.target.value)}
                      type="number"
                      sx={{
                        ".MuiInputBase-root": {
                          height: "calc(100% + 1px) !important",
                        },
                        "& input::placeholder": {
                          fontFamily: "DM Sans",
                        },
                        "& input": {
                          fontFamily: "DM Sans",
                        },
                        fontFamily: "DM Sans",
                        width: "100%",
                      }}
                    />
                  </Box>
                </Box>
              </Box>

              <BlueButton
                onClick={handleSubmit}
                sx={{
                  margin: "30px 0 5px 0",
                  color: "#000",
                  background: theme.palette.secondary.main,
                  ":hover": {
                    background: theme.palette.secondary.main,
                  },
                  fontFamily: "DM Sans",
                }}
              >
                {ButtonTitle}
              </BlueButton>
              <BlueButton
                onClick={handleCancelClick}
                sx={{
                  background: "transparent",
                  fontWeight: "400",
                  color: "#575B66",
                  fontFamily: "DM Sans",
                }}
              >
                {cancelText}
              </BlueButton>
            </InnerDrawer>
          </Box>
        </ClickAwayListener>
      )}

      <Modal open={successOpen} onClose={handleSuccessClose}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "90%",
            bgcolor: "background.paper",
            border: "1px solid gray",
            boxShadow: 24,
            p: 4,
            borderRadius: "14px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <Success imageSrc="/Success.gif" message="Successful Transaction" />
        </Box>
      </Modal>

      <Modal open={cancelOpen} onClose={handleCancelClose}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "90%",
            bgcolor: "background.paper",
            border: "1px solid gray",
            boxShadow: 24,
            p: 4,
            borderRadius: "14px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <Cancel imageSrc="/Error.gif" message="Cancelled Transaction" />
        </Box>
      </Modal>
    </>
  );
};

export default SendModal;
