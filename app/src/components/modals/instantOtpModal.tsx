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
  return (
<></>
  );
};

export default InstantOtpModal;
