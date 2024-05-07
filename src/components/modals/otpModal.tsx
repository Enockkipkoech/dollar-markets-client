import React from "react";
import { Box, Button, SwipeableDrawer, styled } from "@mui/material";
import { CharacterInput, Container } from "@/styles/Inputs";
import CloseIcon from "@mui/icons-material/Close";
import { MainTypo, MiniTypo } from "@/styles/Typos";
import { BlueButton } from "@/styles/Buttons";
import { CustomTextField } from "../textFields/textFields";

interface OtpModalProps {
  isOtpModalOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  phoneNumber: string;
  setPhoneNumber: React.Dispatch<React.SetStateAction<string>>;
  OtpValue: string;
  setOtpValue: React.Dispatch<React.SetStateAction<string>>;
}

const OtpModal: React.FC<OtpModalProps> = ({
  isOtpModalOpen,
  onClose,
  onOpen,
  phoneNumber,
  setPhoneNumber,
  OtpValue,
  setOtpValue,
}) => {
  const StyledBox = styled(Box)(() => ({
    backgroundColor: "fff",
    padding: "60px 20px 0 10px !important",
    position: "relative",
    borderTopLeftRadius: "28px",
    borderTopRightRadius: "28px",
    height: "auto",
    minHeight: "400px",
    width: "100%",

    svg: {
      position: "absolute",
      right: "30px",
      top: "30px",
      cursor: "pointer",
    },
  }));

  const handleChange = (index: any, newValue: string) => {
    // Limit input to 4 characters
    if (newValue.length > 4) return;

    // Update the value of the input field
    const newValueArray = [...OtpValue];
    newValueArray[index] = newValue;
    setOtpValue(newValueArray.join(""));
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
          borderTopRightRadius: "30px",
        },
      }}
      ModalProps={{
        keepMounted: true,
      }}
    >
      <StyledBox>
        <CloseIcon onClick={onClose} sx={{ color: "#1899D5" }} />
        <MainTypo
          sx={{
            fontSize: "28px",
            fontFamily: "Inter",
            fontWeight: "600",
            color: "#000",
            textAlign: "left",
            marginLeft: "14px",
          }}
        >
          Get Started
        </MainTypo>
        <MiniTypo
          sx={{
            fontSize: "14px",
            color: "#415156",
            textAlign: "left",
          }}
        >
          Onboard to earn
        </MiniTypo>
        <br />
        <br />
        <MiniTypo
          sx={{
            fontSize: "10px",
            fontWeight: "400",
            fontFamily: "Roboto",
            color: "#000",
            textAlign: "left",
            mb: "6px",
          }}
        >
          Phone Number
        </MiniTypo>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "90%",
            margin: "auto",
            border: "1px ",
            height: "55px",
          }}
        >
          <CustomTextField
            type="text"
            value={phoneNumber}
            placeholder="Enter number"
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
          >
            send otp
          </Button>
        </Box>
        <br />
        <MiniTypo
          sx={{
            // pl: 2,
            fontFamily: "Inter",
            fontSize: "12px",
            color: "#000",
            textAlign: "left",
            marginBottom: "6px",
            marginTop: "6px",
          }}
        >
          We&apos;ve sent a OTP to your number.
        </MiniTypo>
        <Container>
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
          }}
        >
          Didn&apos;t receive code? Resend.
        </MiniTypo>
        <BlueButton sx={{ width: "90%", margin: "40px 5% 5px 5%" }}>
          Continue
        </BlueButton>
        <BlueButton
          sx={{
            width: "90%",
            margin: "0 5% 5% 5%",
            color: "rgb(0,0,0,0.7)",
            background: "transparent",
            fontWeight: "400",
          }}
          onClick={onClose}
        >
          cancel
        </BlueButton>
      </StyledBox>
    </SwipeableDrawer>
  );
};

export default OtpModal;
