import { useAuth } from "@/context/AuthProvider";
import { useEffect, useState } from "react";
import OtpModal from "../modals/otpModal";
import { Box, Typography } from "@mui/material";
import { BlueButton } from "@/styles/Buttons";
import Cookies from "js-cookie";
import { useTheme } from "@mui/material/styles";
import { useRouter } from "next/router";

interface DefaultLayoutProps {
  children: React.ReactNode;
}

const AuthRequireWrapper: React.FC<DefaultLayoutProps> = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [OtpValue, setOtpValue] = useState("");
  const theme = useTheme();

  const router  =  useRouter();

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  const { user } = useAuth();



  useEffect(()=>{
    const user_id = Cookies.get("token");

    if(!user) {
      router.push("/auth");
    }
  }, [router])

  return <>{children}</>;
  // redirect user to login page if not logged in
  // return router.push("/auth");
  // return (
  //   <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
  //     {children}
  //     {!user_id && (
  //       <>
  //         <OtpModal
  //           isOtpModalOpen={open}
  //           onClose={toggleDrawer(false)}
  //           onOpen={toggleDrawer(true)}
  //           phoneNumber={phoneNumber}
  //           setPhoneNumber={setPhoneNumber}
  //           OtpValue={OtpValue}
  //           setOtpValue={setOtpValue}
  //           ButtonTitle="Continue"
  //         />
  //         <Box
  //           sx={{
  //             position: "fixed",
  //             top: 0,
  //             left: 0,
  //             width: "100vw",
  //             height: "100vh",
  //             backdropFilter: "blur(5px)",
  //             display: "flex",
  //             flexDirection: "column",
  //             alignItems: "center",
  //             justifyContent: "center",
  //             backgroundColor: theme.palette.background.default,
  //             pt: 20,
  //             "@media (min-width: 600px)": {
  //               width: "396px",
  //               left: "50%",
  //               transform: "translateX(-50%)",
  //             },
  //             "@media (max-width: 599px)": {
  //               width: "100vw",
  //               left: "0",
  //               transform: "none",
  //             },
  //           }}
  //         >
  //           <Typography sx={{ color: theme.palette.primary.main }}>
  //             You need to be logged in to access
  //           </Typography>
  //           <BlueButton onClick={toggleDrawer(true)}>Login</BlueButton>
  //         </Box>
  //       </>
  //     )}
  //   </Box>
  // );
};

export default AuthRequireWrapper;
