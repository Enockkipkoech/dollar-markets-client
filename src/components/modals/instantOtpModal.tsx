/**
 * OTP Modal component
 *
 * @param {function} onClose - A function that closes the modal
 * @param {function} onOpen - A function that opens the modal
 * @param {function} sendOtp - A function that sends an OTP to the user's phone number
 * @param {function} verifyOtp - A function that verifies the OTP sent to the user's phone number on continue button
 * @param {string} phoneNumber - The user's phone number
 * @param {function} setPhoneNumber - A function that sets the user's phone number
 * @param {string} OtpValue - The OTP value
 * @param {function} setOtpValue - A function that sets the OTP value
 * @param {boolean} isOtpModalOpen - A boolean that determines if the modal is open
 */

import { Box, Button, SwipeableDrawer } from "@mui/material";
import React, { useState } from "react";
import { CustomTextField } from "../textFields/textFields";
import { CharacterInput, Container } from "@/styles/Inputs";
import { MainTypo, MiniTypo } from "@/styles/Typos";
import { BlueButton } from "@/styles/Buttons";
import { InnerDrawer, InstantDrawer } from "@/styles/common-styles";
import { LOGIN_QUERY } from "@/queries/auth";
import { useMutation } from "@apollo/client";
import Image from "next/image";
import { useRouter } from "next/router";
// import { toast } from "react-hot-toast";

interface InstantOtpModalProps {
  isOtpModalOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  phoneNumber: string;
  setPhoneNumber: React.Dispatch<React.SetStateAction<string>>;
  OtpValue: string;
  setOtpValue: React.Dispatch<React.SetStateAction<string>>;
  sendOtp?: () => void;
  verifyOtp?: () => void;
}

const InstantOtpModal: React.FC<InstantOtpModalProps> = ({
  isOtpModalOpen,
  onClose,
  onOpen,
  phoneNumber,
  setPhoneNumber,
  OtpValue,
  setOtpValue,
  sendOtp,
  verifyOtp
}) => {
  const [phone, setPhone] = useState("0728000107");
  const [login, { loading, data, error }] = useMutation(LOGIN_QUERY);

  const router = useRouter();
  const handleChange = (index: any, newValue: string) => {
    // Limit input to 4 characters
    if (newValue.length > 4) return;

    // Update the value of the input field
    const newValueArray = [...OtpValue];
    newValueArray[index] = newValue;
    setOtpValue(newValueArray.join(""));
  };

  const handleLogin = async () => {
    console.log("clicked");
    try {
      const response = await login({ variables: { phone: phone } });
      console.log("====", response);
    } catch (error) {
      console.error("Error occurred:", error);
    }
  };
  return (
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
          borderTopRightRadius: "30px"
        }
      }}
      ModalProps={{
        keepMounted: true
      }}
    >
      <InstantDrawer>
        <img
          src="/CloseIcon.svg"
          alt="close icon"
          onClick={onClose}
          style={{
            position: "absolute",
            right: "30px",
            top: "30px",
            cursor: "pointer"
          }}
        />
        <MainTypo
          style={{
            fontSize: "20px",
            color: "#0063F5",
            textAlign: "center"
          }}
        >
          Explore Services
        </MainTypo>
        <MiniTypo
          sx={{
            pl: 2,
            fontSize: "14px",
            color: "#6C757D",
            textAlign: "left"
          }}
        >
          To earn, save, and be rewarded in BTC....
        </MiniTypo>
        <br />
        <Box
          sx={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            width: "100%",
            justifyContent: "center"
          }}
        >
          <img src="/explorer/btc.svg" alt="bitcoin" />
        </Box>
        <br />
        <label
          style={{
            marginTop: "30px",
            fontSize: "10px",
            color: "#706F6F",
            fontFamily: "Roboto"
          }}
        >
          Phone
        </label>
        <Box sx={{ display: "flex", flexDirection: "row", height: "55px" }}>
          <CustomTextField
            placeholder="Enter phone number"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            sx={{
              ".MuiInputBase-root": {
                borderTopRightRadius: "0px !important",
                borderBottomRightRadius: "0px !important"
              }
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
                color: "#415156"
              }
            }}
            // onClick={sendOtp}
            onClick={() => handleLogin()}
          >
            send otp
          </Button>
        </Box>
        {/* <label style={{ marginTop: "30px" }}>
          We&apos;ve sent a OTP to your number.
        </label> */}
        <br />
        <Container sx={{ width: "100%" }}>
          {[...Array(4)].map((_, index) => (
            <CharacterInput
              key={index}
              type="text"
              value={OtpValue[index] || ""}
              onChange={(e) => handleChange(index, e.target.value)}
            />
          ))}
        </Container>
        <br />
        <MiniTypo
          sx={{
            fontSize: "10px",
            color: "#706F6F",
            textAlign: "left",
            maxWidth: "100%",
            fontFamily: "Roboto"
          }}
        >
          Didn&apos;t receive code? &#xa0;
          <span
            style={{
              color: "#0063F5",
              cursor: "pointer"
              //   TODO: Add hover effect
            }}
          >
            Resend
          </span>
          .
        </MiniTypo>
        <BlueButton
          sx={{
            margin: "30px 0 5px 0",
            ":hover": {
              background: "#1D6FF2"
            }
          }}
          //   onClick={verifyOtp}
          onClick={() => router.push("/instant-pay/wallet")}
        >
          Continue
        </BlueButton>
        {/* <BlueButton
          sx={{
            color: "rgb(0,0,0,0.7)",
            background: "transparent",
            fontWeight: "400"
          }}
          onClick={onClose}
        >
          cancel
        </BlueButton> */}
      </InstantDrawer>
    </SwipeableDrawer>
  );
};

export default InstantOtpModal;
