import React, { useState } from "react";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { useQuery } from "@apollo/client";
import Cookies from "js-cookie";
import { Box, Typography } from "@mui/material";
import { BlueButton } from "@/styles/Buttons";
import OtpModal from "@/components/modals/otpModal";
import toast from "react-hot-toast";
interface DefaultLayoutProps {
  children: React.ReactNode;
}

const AuthRequireWrapper: React.FC<DefaultLayoutProps> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [OtpValue, setOtpValue] = useState("");

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const is_authenticated = Cookies.get("token");
  const { data, loading, error } = useQuery(GET_CURRENT_USER_QUERY);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error || !data || !data.currentUser) {
    toast.error("You need to be logged in to access this page");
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
        <Box
          sx={{
            width: "100%",
            height: "80vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Box>
            <Typography>You need to be logged in to access</Typography>
            <BlueButton onClick={toggleDrawer(true)}>
              Login
            </BlueButton>
          </Box>
        </Box>
      </>
    );
  }
  Cookies.set("currentUser", JSON.stringify(data?.currentUser));
  return <>{children}</>;
};

export default AuthRequireWrapper;
