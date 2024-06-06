import { Box, Button, SwipeableDrawer, Typography } from "@mui/material";
import React, { useState, useRef } from "react";
import { CustomTextField } from "../textFields/textFields";
import { CharacterInput, Container } from "@/styles/Inputs";
import { MiniTypo } from "@/styles/Typos";
import { BlueButton } from "@/styles/Buttons";
import { InnerDrawer } from "@/styles/common-styles";
import {
  LOGIN_QUERY,
  VERIFY_0TP_QUERY,
  REGISTER_QUERY,
  VERIFY_REGISTER_0TP_QUERY,
} from "@/queries/auth";
import { useMutation } from "@apollo/client";
import toast from "react-hot-toast";
import CircularProgress from "@mui/material/CircularProgress";
import Modal from "@mui/material/Modal";
import Cookies from "js-cookie";
import { useRouter } from "next/router";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  maxWidth: "95vw",
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: "10px",
};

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
}

const OtpModal: React.FC<OtpModalProps> = ({
  isOtpModalOpen,
  onClose,
  onOpen,
  phoneNumber,
  setPhoneNumber,
  OtpValue,
  setOtpValue,
  sendOtp,
  verifyOtp,
  ButtonTitle,
}) => {
  const inputRefs: any = useRef<(HTMLInputElement | null)[]>([]);
  const inputRefsRegister: any = useRef<(HTMLInputElement | null)[]>([]);
  const [open, setOpen] = useState(false);
  const [registerPhoneNumber, setRegisterPhoneNumber] = useState("");
  const [registerOtp, setRegisterOtp] = useState("");
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const router = useRouter();
  const [login, { loading: LoginLoading, data: LoginData, error: LoginError }] =
    useMutation(LOGIN_QUERY);
  const [
    register,
    { loading: registerLoading, data: registerData, error: registerError },
  ] = useMutation(REGISTER_QUERY);
  const [
    registerVerify,
    {
      loading: registerVerifyLoading,
      data: registerVerifyData,
      error: registerVerifyError,
    },
  ] = useMutation(VERIFY_REGISTER_0TP_QUERY);
  const [otpverify, { loading: otpLoading, data: otpData, error: otpError }] =
    useMutation(VERIFY_0TP_QUERY);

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

  const handleChangeRegisterOtp = async (index: number, newValue: string) => {
    if (newValue.length > 1) return; // Each input should only contain one digit

    const newValueArray = [...registerOtp.split("")];
    newValueArray[index] = newValue;

    const updatedRegisterOtpValue = newValueArray.join("");
    setRegisterOtp(updatedRegisterOtpValue);
    console.log(registerOtp, "-=-==");

    // Move focus to the next input field
    if (newValue && index < inputRefsRegister.current.length - 1) {
      inputRefsRegister.current[index + 1]?.focus();
    }
  };

  const handleRegister = async () => {
    try {
      const response = await register({
        variables: { phone: registerPhoneNumber },
      });
      const notify = () =>
        toast.success(
          response.data.msg ||
            "Registration Successfully, proceed to login with an OTP."
        );
      notify();
      setTimeout(() => {
        handleClose()
      }, 3000);
    } catch (error) {
      const notify = () =>
        toast.error(`an error occured,  Please try again later`);
      notify();
      setTimeout(() => {
        handleClose()
      }, 3000);
    }
  };

  const handleLogin = async () => {
    try {
      const response = await login({ variables: { phone: phoneNumber } });
      const notify = () =>
        toast.success(
          response.data.msg || "Otp sent. Please verify your account"
        );
      notify();
    } catch (error) {
      const notify = () =>
        toast.error(`an error occured,  Please try again later`);
      notify();
    }
  };

  const verifyOtpFx = async () => {
    const response = await otpverify({ variables: { otp: OtpValue } });
    try {
      response.data;
      const notify = () =>
        toast.success(response.data.msg || "Otp Verified Successfully.");
      notify();
      Cookies.set("token", response.data.loginVerify.token, { expires: 1 }); // Expires in 1 day
      setTimeout(() => {
        onClose();
      }, 3000);
    } catch (error) {
      const notify = () =>
        toast.error(`an error occured,  Please try again later`);
      notify();
    }
  };

  const verifyRegisterOtpFx = async () => {
    const response = await registerVerify({
      variables: { otp: registerOtp },
    });
    try {
      response.data;
      const notify = () => toast.success("Otp Verified Successfully.");
      notify();
      Cookies.set("token", response.data.loginVerify.token, { expires: 1 }); // Expires in 1 day
      setTimeout(() => {
        handleClose();
      }, 3000);
    } catch (error) {
      const notify = () =>
        toast.error(`an error occured,  Please try again later`);
      notify();
      setTimeout(() => {
        handleClose();
      }, 3000);
    }
  };

  const handlePasteOtp = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text.length === 6 && /^\d+$/.test(text)) {
        setRegisterOtp(text);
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

  const handlePasteOtpRegister = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text.length === 6 && /^\d+$/.test(text)) {
        setOtpValue(text);
        text.split("").forEach((char: any, index: any) => {
          if (inputRefsRegister.current[index]) {
            inputRefsRegister.current[index].value = char;
          }
        });
      } else {
        toast.error("Invalid OTP format");
      }
    } catch (error) {
      toast.error("Failed to read clipboard content");
    }
  };

  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        {/* <Typography id="modal-modal-title" variant="h6" component="h2">
            New User Registration
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              height: "55px",
              mt: 3,
            }}
          >
            <CustomTextField
              placeholder="Enter phone number"
              value={registerPhoneNumber}
              onChange={(e) => setRegisterPhoneNumber(e.target.value)}
              sx={{ width: "100%" }}
            />
          </Box>
          <BlueButton sx={{ mt: 3 }} onClick={() => handleRegister()}>
            {registerLoading ? (
              <CircularProgress sx={{ color: "#fff" }} />
            ) : (
              <>Continue</>
            )}
          </BlueButton> */}
        <Box sx={style}>
          <Box
            sx={{
              minHeight: "448px",
              overflow: "auto",
              color: "black",
              borderTopLeftRadius: "30px",
              borderTopRightRadius: "30px",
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
              label: {
                display: "flex",
                fontSize: "10px",
                fontWeight: "400",
                fontFamily: "Roboto",
                marginTop: "40px",
                marginBottom: "10px",
              },
            }}
          >
            <img src="/CloseIcon.svg" alt="close icon" onClick={onClose} />
            <header style={{ marginTop: "20px" }}>Get Started</header>
            <p>Onboard to earn</p>
            <label style={{ marginTop: "30px" }}>Phone Number</label>
            <Box sx={{ display: "flex", flexDirection: "row", height: "55px" }}>
              <CustomTextField
                placeholder="Enter phone number"
                value={registerPhoneNumber}
                onChange={(e) => setRegisterPhoneNumber(e.target.value)}
                sx={{
                  ".MuiInputBase-root": {
                    borderTopRightRadius: "0px !important",
                    borderBottomRightRadius: "0px !important",
                  },
                }}
              />
              <Button
                sx={{
                  background: "#F0F0F0",
                  height: "calc(100% + 1px) !important",
                  fontWeight: "400",
                  width: "35%",
                  borderRadius: "10px",
                  borderTopLeftRadius: "0",
                  borderBottomLeftRadius: "0",
                  borderTop: "1px solid #DCD9CE",
                  borderRight: "1px solid #DCD9CE",
                  borderBottom: "1px solid #DCD9CE",
                  borderLeft: "none",
                  textTransform: "capitalize",
                  color: "#415156",
                  fontSize: "12px",

                  ":hover": {
                    background: "#F0F0F0",
                    color: "#415156",
                  },
                }}
                onClick={() => handleRegister()}
              >
                {registerLoading ? (
                  <CircularProgress sx={{ color: "#0063F5" }} />
                ) : (
                  <>send otp</>
                )}
              </Button>
            </Box>
            <label style={{ marginTop: "30px" }}>
              We&apos;ve sent a OTP to your number.
            </label>
            <Container sx={{ width: "100%" }}>
              {[...Array(6)].map((_, index) => (
                <CharacterInput
                  key={index}
                  type="text"
                  value={registerOtp[index] || ""}
                  onChange={(e) =>
                    handleChangeRegisterOtp(index, e.target.value)
                  }
                  ref={(el) => {
                    inputRefsRegister.current[index] = el;
                  }}
                  maxLength={1} // Ensure each input field can only take one character
                />
              ))}
            </Container>
            <Button onClick={handlePasteOtpRegister} sx={{ mt: 2, mb: 2 }}>
              Paste OTP
            </Button>
            <MiniTypo
              sx={{
                fontSize: "10px",
                color: "#706F6F",
                textAlign: "left",
                maxWidth: "100%",
              }}
            >
              Didn&apos;t receive code? Resend.
            </MiniTypo>
            <BlueButton
              sx={{
                margin: "30px 0 5px 0",
                ":hover": {
                  background: "#1D6FF2",
                },
              }}
              onClick={verifyRegisterOtpFx}
              disabled={registerVerifyLoading}
            >
              {registerVerifyLoading ? (
                <CircularProgress sx={{ color: "#fff" }} />
              ) : (
                <>Continue</>
              )}
            </BlueButton>
            <BlueButton
              sx={{
                color: "rgb(0,0,0,0.7)",
                background: "transparent",
                fontWeight: "400",
              }}
              onClick={onClose}
            >
              cancel
            </BlueButton>
          </Box>
        </Box>
      </Modal>

      <SwipeableDrawer
        anchor="bottom"
        open={isOtpModalOpen}
        onClose={onClose}
        onOpen={onOpen}
        disableSwipeToOpen={true}
        sx={{
          maxWidth: "400px",
          borderTopLeftRadius: "28px",
          borderTopRightRadius: "28px",
          ".MuiDrawer-paper": {
            borderTopLeftRadius: "30px",
            borderTopRightRadius: "30px",
          },
        }}
        ModalProps={{
          keepMounted: true,
        }}
      >
        <InnerDrawer>
          <img src="/CloseIcon.svg" alt="close icon" onClick={onClose} />
          <header style={{ marginTop: "20px" }}>Get Started</header>
          <p>Onboard to earn</p>
          <label style={{ marginTop: "30px" }}>Phone Number</label>
          <Box sx={{ display: "flex", flexDirection: "row", height: "55px" }}>
            <CustomTextField
              placeholder="Enter phone number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              sx={{
                ".MuiInputBase-root": {
                  borderTopRightRadius: "0px !important",
                  borderBottomRightRadius: "0px !important",
                },
              }}
            />
            <Button
              sx={{
                background: "#F0F0F0",
                height: "calc(100% + 1px) !important",
                fontWeight: "400",
                width: "35%",
                borderRadius: "10px",
                borderTopLeftRadius: "0",
                borderBottomLeftRadius: "0",
                borderTop: "1px solid #DCD9CE",
                borderRight: "1px solid #DCD9CE",
                borderBottom: "1px solid #DCD9CE",
                borderLeft: "none",
                textTransform: "capitalize",
                color: "#415156",
                fontSize: "12px",

                ":hover": {
                  background: "#F0F0F0",
                  color: "#415156",
                },
              }}
              onClick={() => handleLogin()}
            >
              {LoginLoading ? (
                <CircularProgress sx={{ color: "#0063F5" }} />
              ) : (
                <>send otp</>
              )}
            </Button>
          </Box>
          <label style={{ marginTop: "30px" }} onClick={handleOpen}>
            Don&apos;t have an account ? &nbsp;{" "}
            <span style={{ color: "#0063F5" }}>Sign up</span>
          </label>
          <label style={{ marginTop: "30px" }}>
            We&apos;ve sent a OTP to your number.
          </label>
          <Container sx={{ width: "100%" }}>
            {[...Array(6)].map((_, index) => (
              <CharacterInput
                key={index}
                type="text"
                value={OtpValue[index] || ""}
                onChange={(e) => handleChange(index, e.target.value)}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                maxLength={1} // Ensure each input field can only take one character
              />
            ))}
          </Container>
          <Button onClick={handlePasteOtp} sx={{ mt: 2, mb: 2 }}>
            Paste OTP
          </Button>
          <MiniTypo
            sx={{
              fontSize: "10px",
              color: "#706F6F",
              textAlign: "left",
              maxWidth: "100%",
            }}
          >
            Didn&apos;t receive code? Resend.
          </MiniTypo>
          <BlueButton
            sx={{
              margin: "30px 0 5px 0",
              ":hover": {
                background: "#1D6FF2",
              },
            }}
            onClick={verifyOtpFx}
            disabled={otpLoading}
          >
            {otpLoading ? (
              <CircularProgress sx={{ color: "#fff" }} />
            ) : (
              <>Continue</>
            )}
          </BlueButton>
          <BlueButton
            sx={{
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
    </>
  );
};

export default OtpModal;
