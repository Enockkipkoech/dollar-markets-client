import React, { useEffect, useRef, useState } from "react";
import { cryptoData, CustomAutocompelete } from "@/pages/wallet/paymentQR";
import { FlexRowItems } from "@/styles/account-styles";
import { BlueButton } from "@/styles/Buttons";
import { InnerDrawer } from "@/styles/common-styles";
import { isAddress } from "ethers";
import {
  Box,
  Button,
  CircularProgress,
  ClickAwayListener,
  IconButton,
  useTheme,
} from "@mui/material";
import QrCodeScannerTwoToneIcon from "@mui/icons-material/QrCodeScannerTwoTone";
import ContentPasteIcon from "@mui/icons-material/ContentPaste";
import { Html5QrcodeScanner } from "html5-qrcode";

interface SendCrytpoModalProps {
  onClose: () => any;
  onSendCrypto: () => any;
  selectedAsset: string;
  to?: string;
  setTo: React.Dispatch<React.SetStateAction<string>>;
  setSelectedAsset: any;
  withdrawalAddress: string;
  setWithdrawalAddress: React.Dispatch<React.SetStateAction<string>>;
  inputWithdrawAmt: number | string;
  setInputWithdrawAmt: React.Dispatch<React.SetStateAction<number | string>>;
  isLoading?: boolean;
  setLoading?: React.Dispatch<React.SetStateAction<boolean>>;
}

const SendCrytpoModal: React.FC<SendCrytpoModalProps> = ({
  onClose,
  onSendCrypto,
  selectedAsset,
  setSelectedAsset,
  withdrawalAddress,
  setWithdrawalAddress,
  to,
  setTo,
  inputWithdrawAmt,
  setInputWithdrawAmt,
  isLoading,
  setLoading,
}) => {
  //hooks
  const theme = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);

  //styles
  const boxStyles = {
    postion: "relative",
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
  };

  const inputContainerStyles = {
    border: "0.5px solid #575B66",
    height: "52px",
    width: "100%",
    borderRadius: "5px",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 5px 0 2px",
    input: {
      padding: "0 5px",
      outline: "none",
      border: "none",
      fontFamily: "DM Sans",
      color: "#575B66",
      background: "none",
      width: "100%",
      height: "90%",
    },
  };

  const buttonStyles = {
    background: "transparent",
    fontWeight: 400,
    fontFamily: "DM Sans",
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.inputBackground.default,
    ":disabled": {
      color: "#575B66",
      fontWeight: 300,
    },
  };

  //functions
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setWithdrawalAddress(text);
    } catch (error) {
      console.error("Failed to paste content: ", error);
    }
  };

  const isWalletAddressValid =
    withdrawalAddress?.trim() === "" || isAddress(withdrawalAddress);

  //qr-code-scanner

  useEffect(() => {
    if (isScanModalOpen) {
      const scanner = new Html5QrcodeScanner(
        "reader",
        {
          qrbox: {
            width: 250,
            height: 250,
          },
          fps: 10,
        },
        isScanModalOpen // or true, depending on your use case
      );
      // };

      scanner.render(success, error);

      function success(result: string) {
        // handle the scanned code as you like
        console.log(result);
        setWithdrawalAddress(result);
        setScanResult(result);
        setIsScanModalOpen(false);
      }

      function error(error: string) {
        // handle errors
        console.error(error);
      }
    }
  }, [scanResult, isScanModalOpen, setWithdrawalAddress]);

  //check asset and Amoutn values
  const isSendDisabled =
    selectedAsset?.trim() === "" ||
    isNaN(Number(inputWithdrawAmt)) ||
    Number(inputWithdrawAmt) <= 0 ||
    !isWalletAddressValid ||
    withdrawalAddress?.trim() === "" ||
    isLoading;

  return (
    <ClickAwayListener onClickAway={onClose}>
      <Box sx={boxStyles}>
        <InnerDrawer
          sx={{
            paddingBottom: "100px !important",
            width: "100%",
            header: {
              color: "#6C757D",
              fontSize: "14px",
            },
            label: {
              color: "#6C757D",
              fontSize: "14px",
            },
            span: {
              color: "#6C757D",
              fontSize: "14px",
              fontWeight: "400",
              fontFamily: "DM Sans",
              mt: "10px",
            },
          }}
        >
          {!isScanModalOpen && (
            <>
              <img src="/CloseIcon.svg" alt="close icon" onClick={onClose} />
              <header>Send Crypto</header>
              <label>Select Asset</label>
              <CustomAutocompelete
                data={cryptoData}
                setSelectedAsset={setSelectedAsset}
                label=""
                styles={{
                  mt: 0,
                  mb: 5,
                  label: {
                    mt: 0,
                  },
                }}
              />
              <label
                style={{
                  color: isWalletAddressValid ? "" : "red",
                }}
              >
                {isWalletAddressValid
                  ? "Withdrawal Address"
                  : "Invalid Wallet Address"}
              </label>
              <FlexRowItems sx={inputContainerStyles}>
                <input
                  type="text"
                  value={withdrawalAddress}
                  onChange={(e) => setWithdrawalAddress(e.target.value)}
                />
                <IconButton
                  sx={{ padding: "2px !important" }}
                  onClick={handlePaste}
                >
                  <ContentPasteIcon sx={{ width: "25px", color: "#575B66" }} />
                </IconButton>
                <IconButton
                  sx={{ padding: "2px !important" }}
                  onClick={() => {
                    setIsScanModalOpen(true);
                  }}
                >
                  <QrCodeScannerTwoToneIcon
                    sx={{ width: "25px", color: "#575B66" }}
                  />
                </IconButton>
              </FlexRowItems>
              <label
                style={{
                  margin: "25px 0 0 0 !important",
                }}
              >
                Amount
              </label>
              <FlexRowItems
                sx={{
                  ...inputContainerStyles,
                  // mt: "5px",
                  ".max_btn": {
                    display: "flex",
                    color: "#D6FC3E",
                    mr: "10px",
                    padding: "0px !important",
                    minWidth: "20px",
                    textTransform: "none",
                  },
                }}
              >
                <input
                  type="number"
                  value={inputWithdrawAmt}
                  onChange={(e) => setInputWithdrawAmt(e.target.value)}
                />
                {/* <Button className="max_btn">Max</Button> */}
              </FlexRowItems>
              <BlueButton
                sx={buttonStyles}
                onClick={onSendCrypto}
                disabled={isSendDisabled}
              >
                {isLoading ? (
                  <CircularProgress
                    size={20}
                    style={{
                      display: isLoading ? "block" : "none",
                      color: "#575B66",
                    }}
                  />
                ) : (
                  "Send"
                )}
              </BlueButton>
            </>
          )}
          {isScanModalOpen && (
            <>
              <Box
                id="reader"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "20px",
                  width: "100%",
                  height: "360px",
                  position: "relative !important",
                  borderRadius: "15px",
                  border: "1px solid #575B66 !important",
                  button: {
                    borderRadius: "4px",
                    fontSize: "DM Sans !important",
                    height: "35px",
                    padding: "0 15px",
                    border: "none",
                    color: "#000",
                    background: "#D6FC3E",
                    mt: "10px",
                  },
                  img: {
                    display: "none",
                  },
                }}
              ></Box>
              <Box
                sx={{
                  position: "absolute",
                  right: "30px",
                  top: "40px",
                  zIndex: 120,
                  color: "#D6FC3E",
                  height: "20px",
                  width: "20px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  cursor: "pointer",
                }}
                onClick={() => setIsScanModalOpen(false)}
              >
                x
              </Box>
            </>
          )}
        </InnerDrawer>
      </Box>
    </ClickAwayListener>
  );
};

export default SendCrytpoModal;
