import Cancel from "@/components/notifications/error";
import Success from "@/components/notifications/success";
import { CustomTextField } from "@/components/textFields/textFields";
import { BlueButton } from "@/styles/Buttons";
import { InnerDrawer } from "@/styles/common-styles";
import { ValidateAmount } from "@/utils/validators";
import {
  Box,
  ClickAwayListener,
  Modal,
  styled,
  Typography,
  useTheme,
} from "@mui/material";
import React, { useState } from "react";
import PhoneInput from "react-phone-input-international";
import "react-phone-input-international/lib/style.css";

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
  isLoading?: boolean;
}

// Styled component for the flag dropdown
const StyledPhoneInput = styled(PhoneInput)`
  .react-tel-input .selected-flag {
    background-color: gray !important;
    border: none;
  }
  .flag-dropdown {
    background-color: red !important;
    border-radius: 10px;
  }

  .flag-dropdown .flag-container {
    border-bottom: 1px solid #ddd; /* Bottom border for separation */
  }

  .flag-dropdown .flag-container img {
    border-radius: 50%; /* Rounded flags */
  }

  .flag-dropdown .flag-container .country-name {
    color: #333; /* Text color */
    font-family: "DM Sans", sans-serif; /* Font family */
  }

  .flag-dropdown .search-input {
    border: 1px solid #ccc; /* Border color */
    border-radius: 5px;
    padding: 5px; /* Padding */
  }

  .errorText {
    color: red;
    font-family: "DM Sans";
  }
`;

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
  isLoading,
}) => {
  const theme = useTheme();

  const [successOpen, setSuccessOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [amountError, setAmountError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAmount(value);
    const errorMsg = ValidateAmount(value);
    setAmountError(errorMsg);
  };

  const handleSubmit = () => {
    const errorMsg = ValidateAmount(Amount || "");
    setAmountError(errorMsg);

    if (errorMsg) return;

    const phoneError: any = validatePhoneNumber(number || "", { iso2: "ke" });
    if (phoneError) {
      setPhoneError(phoneError);
      return;
    }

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

  const validatePhoneNumber = (value: string, country: any): string | null => {
    if (!value) {
      return "Please enter a valid phone number.";
    }

    if (country.iso2 === "ke") {
      const kenyanNumber = value.replace(/^254/, "");
      const isValidKenyan = /^([07|01][0-9]{8})$/.test(kenyanNumber);
      return isValidKenyan ? null : "Invalid Kenyan phone number.";
    } else if (country.iso2 === "ug") {
      const ugandanNumber = value.replace(/^256/, "");
      const isValidUgandan = /^([039|041|070|077|078][0-9]{7})$/.test(
        ugandanNumber
      );
      return isValidUgandan ? null : "Invalid Ugandan phone number.";
    } else if (country.iso2 === "tz") {
      const tanzanianNumber = value.replace(/^255/, "");
      const isValidTanzanian = /^([068|078|071|065|067][0-9]{7})$/.test(
        tanzanianNumber
      );
      return isValidTanzanian ? null : "Invalid Tanzanian phone number.";
    } else if (country.iso2 === "rw") {
      const rwandanNumber = value.replace(/^250/, "");
      const isValidRwandan = /^([072|073|078|079][0-9]{7})$/.test(
        rwandanNumber
      );
      return isValidRwandan ? null : "Invalid Rwandan phone number.";
    }
    return "";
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
                      color: "#848884",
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
                    <StyledPhoneInput
                      country={"ke"}
                      value={number}
                      onChange={(phone, country) => {
                        setNumber(phone);
                        const errorMsg = validatePhoneNumber(phone, country);
                        setPhoneError(errorMsg);
                      }}
                      regions={"africa"}
                      onlyCountries={["ke", "ug", "tz", "rw"]}
                      areaCodes={{
                        ke: ["254", "07", "01"], // Kenya area codes
                        ug: ["256", "039", "041", "070", "077", "078"], // Uganda area codes
                        tz: ["255", "068", "078", "071", "065", "067"], // Tanzania area codes
                        rw: ["250", "072", "073", "078", "079"], // Rwanda area codes
                      }}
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
                  {phoneError && (
                    <Typography sx={{ fontFamily: "DM Sans", color: "red" }}>
                      {phoneError}
                    </Typography>
                  )}
                </Box>
                <Box>
                  <label
                    style={{
                      margin: "2rem 0",
                      color: "#848884",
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
                      placeholder="Enter amount"
                      value={Amount}
                      onChange={handleAmountChange}
                      type="number"
                      sx={{
                        ".MuiInputBase-root": {
                          height: "calc(100% + 1px) !important",
                        },
                        "& input::placeholder": {
                          fontFamily: "DM Sans",
                          color: "#b4a0a0",
                        },
                        "& input": {
                          fontFamily: "DM Sans",
                        },
                        fontFamily: "DM Sans",
                        width: "100%",
                        color: "#b4a0a0",
                      }}
                    />
                  </Box>
                  {amountError && (
                    <Typography
                      sx={{
                        fontFamily: "DM Sans",
                        color: "red",
                        paddingTop: "5px",
                      }}
                    >
                      {amountError}
                    </Typography>
                  )}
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
                {isLoading ? "Sending..." : ButtonTitle}
                {/* {ButtonTitle} */}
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

      {/* Success and Cancel Modal to be commented out on live testing */}

      {/* <Modal open={successOpen} onClose={handleSuccessClose}>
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
      </Modal> */}
    </>
  );
};

export default SendModal;
