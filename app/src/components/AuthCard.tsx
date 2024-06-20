import React, { useState, useEffect } from "react";
import OtpModal from "@/components/modals/otpModal";
import { CardWhiteTypo, BigWhiteTypo } from "@/styles/Typos";
import { LandingButton } from "@/styles/landing-styles";
import { Box } from "@mui/material";
import Image from "next/image";
import Cookies from "js-cookie";
import { WhiteButton } from "@/styles/Buttons";
import { useRouter } from "next/router";

function AuthCard({title}: {title: string}) {
  const [open, setOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [OtpValue, setOtpValue] = useState("");

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const is_authenticated = Cookies.get("token");
  const router = useRouter();
  const { query } = router;

  useEffect(() => {
    console.log(query); // Log query parameters to the console
  if(query?.action == "login"){
    toggleDrawer(true)();
  }
  }, [query]);

  return (
    <>
      <OtpModal
        isOtpModalOpen={open}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
        phoneNumber={phoneNumber}
        setPhoneNumber={setPhoneNumber}
        OtpValue={OtpValue}
        setOtpValue={setOtpValue}
        ButtonTitle="Continue"
      />
      {is_authenticated ? (
        <>
          {" "}
          <Box
            sx={{
              background: "#0063F5",
              borderRadius: "12px",
              p: "5%",
              backgroundImage: `url("/gmc_frame.png")`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              mb:2
            }}
          >
            <CardWhiteTypo>Welcome Back,</CardWhiteTypo>
            <Box
              sx={{
                // display: "flex",
                justifyContent: "space-between",
                mt: "4%",
              }}
            >
              <Image src="/dollar.png" width={74} height={41} alt="" />
            </Box>
          </Box>
        </>
      ) : (
        <>
          {" "}
          <Box
            sx={{
              background: "#0063F5",
              borderRadius: "12px",
              p: "5%",
              backgroundImage: `url("/gmc_frame.png")`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
              mb:2
            }}
          >
            <CardWhiteTypo>Welcome,</CardWhiteTypo>
            <BigWhiteTypo sx={{ mt: "4%" }}>{title}</BigWhiteTypo>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: "4%",
              }}
            >
              <WhiteButton
                onClick={toggleDrawer(true)}
                sx={{ width: "auto" }}
              >
                Log In / Sign Up
              </WhiteButton>
              <Image src="/dollar.png" width={74} height={41} alt="" />
            </Box>
          </Box>
        </>
      )}
    </>
  );
}

export default AuthCard;
