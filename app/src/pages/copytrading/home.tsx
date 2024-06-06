import DefaultLayout from "@/components/layouts";
import {
  EarninContainer,
  PeopleEarninWrapper,
} from "@/styles/copytrading-styles";
import { Box } from "@mui/material";
import React, { useState } from "react";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { BlueButton } from "@/styles/Buttons";
import OtpModal from "@/components/modals/otpModal";
import { useRouter } from "next/router";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";

const PeopleAreEarning = () => {
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [OtpValue, setOtpValue] = useState("");
  const router = useRouter();

  const toggleOtpWithdrawModal = (newOpen: boolean) => () => {
    setIsOtpModalOpen(newOpen);
  };

  const handlePersonClick = () => {
    router.push("/copytrading/tradeSingle");
  };

  return (
    <DefaultLayout>
      <AuthRequireWrapper>
      <PeopleEarninWrapper>
        <h1>People are earning</h1>
        <EarninContainer>
          <Box className="people-earning" onClick={() => handlePersonClick()}>
            <Box className="individual-earning">
              <img
                src="https://source.unsplash.com/1000x1000/?woman"
                alt="person"
              />
              <Box className="name_amount">
                <header>Shiko</header>
                <span>19% of Kes. 20,000</span>
              </Box>
            </Box>
            <Box className="timer_box">
              <AccessTimeIcon sx={{ color: "#0063F5", fontSize: "16px" }} />
              <span>24hrs</span>
            </Box>
          </Box>

          <Box className="people-earning" onClick={() => handlePersonClick()}>
            <Box className="individual-earning">
              <img
                src="https://source.unsplash.com/1000x1000/?man"
                alt="person"
              />
              <Box className="name_amount">
                <header>Vincent</header>
                <span>19% of Kes. 20,000</span>
              </Box>
            </Box>
            <Box className="timer_box">
              <AccessTimeIcon sx={{ color: "#0063F5", fontSize: "16px" }} />
              <span>24hrs</span>
            </Box>
          </Box>

          <Box className="people-earning" onClick={()=> handlePersonClick()}>
            <Box className="individual-earning">
              <img
                src="https://source.unsplash.com/1000x1000/?girl"
                alt="person"
              />
              <Box className="name_amount">
                <header>Gemini</header>
                <span>19% of Kes. 20,000</span>
              </Box>
            </Box>
            <Box className="timer_box">
              <AccessTimeIcon sx={{ color: "#0063F5", fontSize: "16px" }} />
              <span>24hrs</span>
            </Box>
          </Box>
        </EarninContainer>
        <span>Wanna be the next one?</span>
        <BlueButton
          sx={{
            height: "45px",
            ":hover": {
              backgroundColor: "#0063F5",
              color: "#fff",
            },
          }}
          onClick={toggleOtpWithdrawModal(true)}
        >
          Yes
        </BlueButton>
      </PeopleEarninWrapper>
      <OtpModal
        isOtpModalOpen={isOtpModalOpen}
        onClose={toggleOtpWithdrawModal(false)}
        onOpen={toggleOtpWithdrawModal(true)}
        phoneNumber={phoneNumber}
        setPhoneNumber={setPhoneNumber}
        OtpValue={OtpValue}
        setOtpValue={setOtpValue}
      />
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default PeopleAreEarning;
