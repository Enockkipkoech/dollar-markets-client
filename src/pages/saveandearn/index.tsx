import DefaultLayout from "@/components/layouts";
import { BlueButton } from "@/styles/Buttons";
import { MainTypo, MiniTypo } from "@/styles/Typos";
import { styled, Box } from "@mui/material";
import React, { useState } from "react";
import { useRouter } from "next/router";
import OtpModal from "@/components/modals/otpModal";

function Otp(props: any) {
  const router = useRouter();
  const SvgImage = styled("img")({
    maxWidth: "90%",
    width: "300px",
  });

  const [open, setOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [OtpValue, setOtpValue] = useState("");

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  return (
    <>
      <DefaultLayout>
        <Box sx={{ textAlign: "center" }}>
          <MainTypo sx={{ pt: 4 }}>Save and earn</MainTypo>
          <SvgImage src="/save.svg" alt="otp" sx={{ mt: 8 }} />
          <MainTypo sx={{ pt: 4, fontSize: "20px" }}>
            Earn up to 6% interest p.a
          </MainTypo>
          <br />
          <MiniTypo sx={{ width: "50%", fontSize: "12px" }}>
            Kwachua madollar and earn. Easy free for you
          </MiniTypo>
          <br />
          <br />
          <br />
          <br />
          <br />
          <br />
          <BlueButton onClick={toggleDrawer(true)} sx={{ width: "90%" }}>
            Explore
          </BlueButton>
        </Box>

        <OtpModal
          isOtpModalOpen={open}
          onClose={toggleDrawer(false)}
          onOpen={toggleDrawer(true)}
          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
          OtpValue={OtpValue}
          setOtpValue={setOtpValue}
          //TODO: Implement sendOtp and verifyOtp
          sendOtp={() => console.log(`send otp to ${phoneNumber}`)}
          verifyOtp={() =>
            console.log(`successfull otp code: ${OtpValue}  verification`)
          }
        />
      </DefaultLayout>
    </>
  );
}

export default Otp;
