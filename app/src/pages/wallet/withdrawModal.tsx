import React from "react";
import { Box, ClickAwayListener, useTheme } from "@mui/material";
import { InnerDrawer } from "@/styles/common-styles";
import { CustomTextField } from "@/components/textFields/textFields";
import { BlueButton } from "@/styles/Buttons";

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: () => void; // Adjust this type according to your actual submission logic
  modalTitle?: string; // Dynamically pass modal title
  Address?: string;
  setAddress: React.Dispatch<React.SetStateAction<string>>;
  Amount?: string;
  setAmount: React.Dispatch<React.SetStateAction<string>>;
  ButtonTitle?: string;
  AddressLabel?: string;
  cancelText?: string;
}

const WithdrawModal: React.FC<WithdrawModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  modalTitle,
  Address,
  setAddress,
  Amount,
  setAmount,
  ButtonTitle = "Continue",
  AddressLabel = "Address",
  cancelText = "Cancel",
}) => {
  const theme = useTheme();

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
              bottom: "0",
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
                  marginTop: "20px",
                  color: theme.palette.primary.main,
                  fontFamily: "DM Sans",
                  fontSize: "1.2rem",
                }}
              >
                {modalTitle} {/* Render dynamic modal title */}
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
                      marginTop: "1rem",
                      color: theme.palette.subTextColor.default,
                      fontFamily: "DM Sans",
                      paddingLeft: "3px",
                    }}
                  >
                    {modalTitle}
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
                      placeholder={AddressLabel}
                      value={Address}
                      onChange={(e) => setAddress(e.target.value)}
                      type="text"
                      sx={{
                        ".MuiInputBase-root": {
                          borderTopRightRadius: "0px !important",
                          borderBottomRightRadius: "0px !important",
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
                <Box>
                  <label
                    style={{
                      marginTop: "1rem",
                      color: theme.palette.subTextColor.default,
                      fontFamily: "DM Sans",
                      paddingLeft: "3px",
                    }}
                  >
                    Amount (KES)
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
                      placeholder="87000.00"
                      value={Amount}
                      onChange={(e) => setAmount(e.target.value)}
                      type="text"
                      sx={{
                        ".MuiInputBase-root": {
                          borderTopRightRadius: "0px !important",
                          borderBottomRightRadius: "0px !important",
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
                onClick={onSubmit} // Call onSubmit function on button click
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
                onClick={onClose} // Close modal on cancel button click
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
    </>
  );
};

export default WithdrawModal;
