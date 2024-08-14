import { Box, Button, ClickAwayListener } from "@mui/material";
import React, { useState, useRef, useEffect } from "react";
import { CustomTextField } from "../textFields/textFields";
import { CharacterInput, Container } from "@/styles/Inputs";
import { MiniTypo } from "@/styles/Typos";
import { BlueButton } from "@/styles/Buttons";
import { InnerDrawer } from "@/styles/common-styles";
import { AUTH_USER_QUERY, AUTH_VERIFY_QUERY } from "@/queries/auth";
import { useMutation } from "@apollo/client";
import toast from "react-hot-toast";
import CircularProgress from "@mui/material/CircularProgress";
import Cookies from "js-cookie";
import { useRouter } from "next/router";
import { useTheme } from "@mui/material/styles";

interface OtpModalProps {
  isOtpModalOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  phoneNumber: string;
  setPhoneNumber: React.Dispatch<React.SetStateAction<string>>;
  OtpValue: string;
  setOtpValue: React.Dispatch<React.SetStateAction<string>>;
  sendOtp?: () => void;
  verifyOtp?: () => void;
  ButtonTitle?: string;
  ModalText?: string;
  onboardText?: string;
  continueText?: string;
  phoneNumberLabel?: string;
  otpSentMessage?: string;
  sendOtpText?: string;
  cancelText?: string;
}

const OtpModal: React.FC<OtpModalProps> = ({
  isOtpModalOpen,
  onClose,
  phoneNumber,
  setPhoneNumber,
  OtpValue,
  setOtpValue,
  ButtonTitle = "Continue",
  ModalText = "Get Started",
  onboardText = "Onboard to Earn",
  continueText = "Continue",
  phoneNumberLabel = "Phone Number",
  otpSentMessage = "We've sent an OTP to your number.",
  sendOtpText = "Send OTP",
  cancelText = "Cancel",
}) => {
  const inputRefs: any = useRef<(HTMLInputElement | null)[]>([]);
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const router = useRouter();

  const [authUser, { loading: authUserLoading, error: authUserError }] =
    useMutation(AUTH_USER_QUERY);
  const [
    authVerifyOtp,
    { loading: authVerifyOtpLoading, error: authVerifyError },
  ] = useMutation(AUTH_VERIFY_QUERY);

  const handleChange = async (index: number, newValue: string) => {
    if (newValue.length > 1) return; // Each input should only contain one digit

    const newValueArray = [...OtpValue.split("")];
    newValueArray[index] = newValue;

    const updatedOtpValue = newValueArray.join("");
    setOtpValue(updatedOtpValue);

    // Move focus to the next input field
    if (newValue && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleAuthUser = async () => {
    try {
      const response = await authUser({
        variables: { data: { phone: phoneNumber } },
      });
      const notify = () =>
        toast.success(
          response.data.authUser.msg ||
            "An OTP has been sent. Proceed to verify your account."
        );
      notify();
      setIsOtpSent(true);
      setTimeout(() => {
        handleClose();
      }, 3000);
    } catch (error) {
      const notify = () =>
        toast.error(
          authUserError?.message! || "An error occured, Please try again later"
        );
      setIsOtpSent(false);
      notify();
    }
  };

  const handleAuthVerifyOTP = async () => {
    try {
      const response = await authVerifyOtp({
        variables: {
          where: {
            token: OtpValue,
          },
        },
      });
      response.data;
      const notify = () =>
        toast.success(
          response.data.authVerify.msg || "Otp Verified Successfully."
        );
      notify();
      Cookies.set("token", response.data.authVerify.token, { expires: 1 }); // Expires in 1 day
      setTimeout(() => {
        onClose();
        const urlWithoutQuery = router.asPath.split("?")[0];
        // console.log(urlWithoutQuery);
        router.push(urlWithoutQuery);
      }, 3000);

      window.location.reload();
    } catch (error) {
      toast.error(
        authVerifyError?.message! || "An error occured, Please try again later"
      );
    }
  };

  const handlePasteOtp = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text.length === 6 && /^\d+$/.test(text)) {
        setOtpValue(text);
        text.split("").forEach((char: any, index: any) => {
          if (inputRefs.current[index]) {
            inputRefs.current[index].value = char;
          }
        });
      } else {
        toast.error("Invalid OTP format");
      }
    } catch (error) {
      toast.error("Failed to read clipboard content");
    }
  };
  const theme = useTheme();

  const { query } = router;
  useEffect(() => {
    // console.log(query);
  }, [query]);
  return (
    <>
      {isOtpModalOpen && (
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
                {ModalText}
              </header>
              <p
                style={{
                  color: theme.palette.subTextColor.default,
                  fontFamily: "DM Sans",
                }}
              >
                {onboardText}
              </p>
              <label
                style={{
                  marginTop: "30px",
                  color: theme.palette.subTextColor.default,
                  fontFamily: "DM Sans",
                }}
              >
                {phoneNumberLabel}
              </label>
              <Box
                sx={{ display: "flex", flexDirection: "row", height: "55px" }}
              >
                <CustomTextField
                  placeholder="e.g +254 725 123 456"
                  value={phoneNumber}
                  InputProps={{ inputProps: { min: 0 } }}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  onWheel={(e: any) => e.target.blur()}
                  type="number"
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
                      fontFamily: "DM Sans", // Input text font family
                    },
                    fontFamily: "DM Sans",
                  }}
                />
                <Button
                  sx={{
                    background: phoneNumber.length >= 9 ? "#F0F0F0" : "#232329",
                    height: "calc(100% + 1px) !important",
                    fontWeight: "400",
                    width: "35%",
                    borderRadius: "10px",
                    borderTopLeftRadius: "0",
                    borderBottomLeftRadius: "0",
                    borderTop: "1px solid #232329",
                    borderRight: "1px solid #232329",
                    borderBottom: "1px solid #232329",
                    borderLeft: "none",
                    textTransform: "capitalize",
                    color: "#415156",
                    fontSize: "12px",
                    fontFamily: "DM Sans",

                    ":hover": {
                      background: "#F0F0F0",
                      color: "#575B66",
                    },
                  }}
                  onClick={() => handleAuthUser()}
                >
                  {authUserLoading ? (
                    <CircularProgress sx={{ color: "#0063F5" }} />
                  ) : (
                    <>{sendOtpText}</>
                  )}
                </Button>
              </Box>
              {isOtpSent ? (
                <>
                  <label
                    style={{
                      marginTop: "30px",
                      color: theme.palette.subTextColor.default,
                      fontFamily: "DM Sans",
                    }}
                  >
                    {sendOtpText}
                    {/* We&apos;ve sent a OTP to your number. */}
                  </label>
                  <Container sx={{ width: "100%" }}>
                    {[...Array(6)].map((_, index) => (
                      <CharacterInput
                        onWheel={(e: any) => e.target.blur()}
                        placeholder="_"
                        key={index}
                        type="number"
                        value={OtpValue[index] || ""}
                        onChange={(e: any) => {
                          handleChange(index, e.target.value);
                        }}
                        ref={(el) => {
                          inputRefs.current[index] = el;
                        }}
                        maxLength={1} // Ensure each input field can only take one character
                      />
                    ))}
                  </Container>
                  <Button
                    onClick={handlePasteOtp}
                    sx={{ mt: 2, mb: 2, fontFamily: "DM Sans" }}
                  >
                    Paste OTP
                  </Button>
                </>
              ) : (
                <>
                  <Container
                    sx={{ width: "100%", minHeight: "2.0rem" }}
                  ></Container>
                </>
              )}
              <MiniTypo
                sx={{
                  fontSize: "10px",
                  color: "#706F6F",
                  textAlign: "left",
                  maxWidth: "100%",
                }}
              >
                {/* Didn&apos;t receive code? Resend. */}
              </MiniTypo>
              <BlueButton
                sx={{
                  margin: "30px 0 5px 0",
                  color: "#000",
                  background: theme.palette.secondary.main,
                  ":hover": {
                    background: theme.palette.secondary.main,
                  },
                  fontFamily: "DM Sans",
                }}
                onClick={handleAuthVerifyOTP}
                disabled={authVerifyOtpLoading}
              >
                {authVerifyOtpLoading ? (
                  <CircularProgress sx={{ color: "#000" }} />
                ) : (
                  <>{continueText}</>
                )}
              </BlueButton>
              <BlueButton
                sx={{
                  background: "transparent",
                  fontWeight: "400",
                  color: "#575B66",
                  fontFamily: "DM Sans",
                }}
                onClick={onClose}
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

export default OtpModal;
