import { useAuth } from "@/context/AuthProvider";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import OtpModal from "../modals/otpModal";
import { Box, Typography } from "@mui/material";
import { BlueButton } from "@/styles/Buttons";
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

  const { user } = useAuth()!;

  const router = useRouter();

  useEffect(() => {
    if (!user) {
      // router.push("/login");
    }
  }, [router, user]);

  if (!user) {
    return null; // or any other fallback behavior
  }

  if (!user) {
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
            <BlueButton onClick={toggleDrawer(true)}>Login</BlueButton>
          </Box>
        </Box>
      </>
    );
  }

  return <>{children}</>;
};

export default AuthRequireWrapper;
