import React from "react";
import DefaultLayout from "../layouts";
import { Box } from "@mui/material";
import { WhiteButton } from "@/styles/Buttons";
import InstantOtpModal from "../modals/instantOtpModal";
import CommonCard from "@/pages/landing/commonCard";

const WelcomePage = (props: any) => {
  const [isOtpModalOpen, setIsOtpModalOpen] = React.useState(false);
  const [phoneNumber, setPhoneNumber] = React.useState("");
  const [OtpValue, setOtpValue] = React.useState("");

  const toggleOtpWithdrawModal = (newOpen: boolean) => () => {
    setIsOtpModalOpen(newOpen);
  };

  return (
    <DefaultLayout pageTitle="Explore services">
      <Box sx={{ background: "#F8F9FA", p: "2%", mt: "4%" }}>
        <CommonCard />
        <WhiteButton
          sx={{
            height: "30px",
            alignSelf: "self-end",
            color: "#fff",
            background: "#0063F5",
            mt: 2,
          }}
          onClick={toggleOtpWithdrawModal(true)}
        >
          Start Now
        </WhiteButton>
        <InstantOtpModal
          isOtpModalOpen={isOtpModalOpen}
          onClose={toggleOtpWithdrawModal(false)}
          onOpen={toggleOtpWithdrawModal(true)}
          phoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
          OtpValue={OtpValue}
          setOtpValue={setOtpValue}
        />
      </Box>
    </DefaultLayout>
  );
};

export default WelcomePage;
