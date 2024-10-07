import React, {
  ChangeEvent,
  KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  Box,
  Button,
  CircularProgress,
  Container,
  InputAdornment,
  Typography,
  useTheme,
} from "@mui/material";
import { useRouter } from "next/router";
import AuthLayout from "@/components/layouts/AuthLayout";
import { StaterTag, StaterTitle } from "@/styles/auth-styles";
import Image from "next/image";
import { CustomTextField } from "@/components/textFields/textFields";
import { useMutation } from "@apollo/client";
import { AUTH_USER_QUERY, AUTH_VERIFY_QUERY } from "@/queries/auth";
import toast from "react-hot-toast";
import Cookies from "js-cookie";
import { CharacterInput } from "@/styles/Inputs";
import { BlueButton } from "@/styles/Buttons";
import { setCookie } from "@/utils/auth-lib";
import { getCountryCountryCode } from "@/utils/ip-info";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";

const phoneRegex =
  /^(?:\+254|254|0)(?:(7[0-9]{8})|(11[0-9]{7})|(3[0-9]{8})|(5[0-6][0-9]{7})|(8[0-9]{8})|(6[34][0-9]{7})|(7[0-6][0-9]{7}))$/;

function AuthUser() {
  const [isOtpSent, setIsOtpSent] = useState(false);
  const inputRefs: any = useRef<(HTMLInputElement | null)[]>([]);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [OtpValue, setOtpValue] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [resendTimer, setResendTimer] = useState<number | null>(null);
  const [isPhoneValid, setIsPhoneValid] = useState(false);

  const router = useRouter();
  const theme = useTheme();

  const [authUser, { loading: authUserLoading, error: authUserError }] =
    useMutation(AUTH_USER_QUERY);

  // console.log("authUserError: ", authUser);

  const [
    authVerifyOtp,
    { loading: authVerifyOtpLoading, error: authVerifyError },
  ] = useMutation(AUTH_VERIFY_QUERY);

  const handleChange = async (index: number, newValue: string) => {
    const newValueArray = [...OtpValue.split("")];

    if (newValue === "") {
      newValueArray[index] = newValue;
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (newValue.length === 1) {
      newValueArray[index] = newValue;
      if (index < inputRefs.current.length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    } else if (index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
      newValueArray[index] = newValue;
    }

    const updatedOtpValue = newValueArray.join("");
    setOtpValue(updatedOtpValue);
  };

  useEffect(() => {
    getCountryCountryCode()
      .then((data) => {
        // console.log("IP User info: -> ", data);
      })
      .catch((error) => {
        console.error("Error getting user IP info: ", error);
      });
  }, [router]);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (resendTimer !== null && resendTimer > 0) {
      timer = setTimeout(
        () => setResendTimer((prev) => (prev !== null ? prev - 1 : null)),
        1000
      );
    } else if (resendTimer === 0) {
      setResendTimer(null);
    }
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [resendTimer]);

  const normalizePhoneNumber = (number: string) => {
    return number;
  };

  const validatePhoneNumber = (number: string) => {
    const normalizedNumber = normalizePhoneNumber(number);
    return "";
  };

  const isEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isPhone = (phone: string) => {
    if (phoneRegex.test(phone) || additionalPhoneNumberFormats(phone)) {
      setIsPhoneValid(true);
      return true;
    } else {
      setIsPhoneValid(false);
      return false;
    }
  };

  const handleAuthUser = async () => {
    console.log("IS Verified: ", isEmail(phoneNumber));

    if (isEmail(phoneNumber) || isPhone(phoneNumber)) {
      try {
        const response = await authUser({
          variables: { data: { phone: phoneNumber } },
        });

        console.log("Response: ", response);

        if (response.data.authUser.token) {
          const notify = () =>
            toast.success("Successful login. Redirecting...");
          notify();
          Cookies.set("token", response.data.authUser.token, { expires: 1 });
          localStorage.setItem("token", response.data.authUser.token);
          const urlWithoutQuery = router.asPath.split("?")[0];
          console.log("Page: ", urlWithoutQuery === "/auth");
          router.push(urlWithoutQuery === "/auth" ? "/" : urlWithoutQuery);
        } else {
          const notify = () =>
            toast.success(
              response.data.authUser.msg ||
                "An OTP has been sent. Proceed to verify your account."
            );
          notify();
          setIsOtpSent(true);
          setResendTimer(60);
        }
      } catch (error) {
        console.log("Error: ", error);
        const notify = () =>
          toast.error(
            authUserError?.message! ||
              "An error occurred, Please try again later"
          );
        setIsOtpSent(false);
        notify();
      }
    } else {
      setPhoneError("Invalid email or phone number");
      return;
    }
  };

  const handleResendCode = async () => {
    try {
      const response = await authUser({
        variables: { data: { phone: phoneNumber } },
      });

      const notify = () =>
        toast.success(
          response.data.authUser.msg ||
            "An OTP has been sent again. Please check your phone."
        );
      notify();
      setResendTimer(60);
    } catch (error) {
      toast.error("Failed to resend OTP. Please try again later.");
    }
  };

  const handleAuthVerifyOTP = async () => {
    if (isEmail(phoneNumber) || isPhone(phoneNumber)) {
      try {
        const response = await authVerifyOtp({
          variables: {
            where: {
              token: OtpValue,
              phone: phoneNumber,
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
        localStorage.setItem("token", response.data.authVerify.token);
        const urlWithoutQuery = router.asPath.split("?")[0];

        router.push(urlWithoutQuery === "/auth" ? "/" : urlWithoutQuery);
      } catch (error) {
        toast.error(
          authVerifyError?.message! ||
            "An error occurred, Please try again later"
        );
      }
    } else {
      setPhoneError("Invalid email or phone number");
      return;
    }
  };

  const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    setPhoneNumber(input);
    setPhoneError("");
    setIsOtpSent(false);
  };

  const additionalPhoneNumberFormats = (phoneNumber: string) => {
    const result = phoneNumber.replace(/\D/g, "");
    return /000000/.test(result);
  };

  const handlePhoneNumberKeyPress = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter") {
      handleAuthUser();
    }
  };

  const handleClose = () => {
    setPhoneNumber("");
    setOtpValue("");
    setIsOtpSent(false);
    router.push("/");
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

  return (
    <AuthRequireWrapper>
      <AuthLayout pageTitle="Auth | Dollar App Access">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "left",
            height: "100%",
            padding: "20px 15px 0 15px",
            position: "relative",
            marginTop: "5rem",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignContent: "center",
              paddingBottom: "4rem",
            }}
          >
            <Image src="/Logo.svg" height={90} width={90} alt="logo" />
          </Box>
          <StaterTitle variant="h4">Get Started</StaterTitle>
          {/* <StaterTag>Onboard to Earn</StaterTag> */}
          <Box sx={{ mt: 3 }}>
            <StaterTag
              sx={{
                paddingBottom: "10px",
              }}
            >
              Phone / Email
            </StaterTag>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                height: "55px",
                marginBottom: "1.5rem",
              }}
            >
              <CustomTextField
                placeholder="Email or Phone number"
                value={phoneNumber}
                InputProps={{
                  inputProps: { min: 0 },
                  endAdornment: (
                    <InputAdornment position="end">
                      <Button
                        sx={{
                          background: "#D6FC3E",
                          fontWeight: "400",
                          borderRadius: "4px",
                          textTransform: "capitalize",
                          color: "#131316",
                          fontSize: "12px",
                          fontFamily: "DM Sans",
                          height: "36px",
                          padding: "0 1.76rem",

                          ":disabled": {
                            background: "#706F6F",
                            color: "#131316",
                          },
                        }}
                        onClick={handleAuthUser}
                        disabled={isOtpSent}
                      >
                        Enter
                      </Button>
                    </InputAdornment>
                  ),
                }}
                onChange={handlePhoneNumberChange}
                onKeyPress={(event) => {
                  isOtpSent ? "" : handlePhoneNumberKeyPress(event);
                }}
                onWheel={(e: any) => e.target.blur()}
                type="text"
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
            {phoneError && (
              <Typography color="error" sx={{ mb: 2, fontFamily: "DM Sans" }}>
                {phoneError}
              </Typography>
            )}
            {isOtpSent ? (
              <>
                <StaterTag
                  style={{
                    marginTop: "30px",
                    color: theme.palette.subTextColor.default,
                    fontFamily: "DM Sans",
                    paddingBottom: "10px",
                  }}
                >
                  We&apos;ve sent a OTP to your number.
                </StaterTag>
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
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
                      maxLength={1}
                    />
                  ))}
                </Box>
                <StaterTag
                  onClick={handlePasteOtp}
                  sx={{ mt: 2, mb: 2, fontFamily: "DM Sans" }}
                >
                  Paste OTP
                </StaterTag>
              </>
            ) : (
              <>
                <Container
                  sx={{ width: "100%", minHeight: "2.0rem" }}
                ></Container>
              </>
            )}

            {isOtpSent ? (
              <>
                <StaterTag
                  sx={{
                    color: "#706F6F",
                    textAlign: "left",
                    maxWidth: "100%",
                    fontWeight: 400,
                    fontFamily: "DM Sans",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  Didn&apos;t receive code ?{" "}
                  <Typography
                    sx={{
                      color: "#D6FC3E",
                      fontFamily: "DM Sans",
                      cursor: resendTimer ? "not-allowed" : "pointer",
                      fontWeight: 400,
                      fontSize: "14px",

                      "&:hover": {
                        color: resendTimer ? "#706F6F" : "#D6FC3E",
                      },
                    }}
                    onClick={!resendTimer ? handleResendCode : undefined}
                  >
                    &#xa0;{" "}
                    {resendTimer ? `Resend in ${resendTimer}s` : "Resend"}
                  </Typography>
                </StaterTag>
                <BlueButton
                  sx={{
                    margin: "20px 0",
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
                    <>Continue</>
                  )}
                </BlueButton>
              </>
            ) : null}
          </Box>
        </Box>
      </AuthLayout>
    </AuthRequireWrapper>
  );
}

export default AuthUser;
