import DefaultLayout from "@/components/layouts";
import {
  EarninContainer,
  PeopleEarninWrapper,
} from "@/styles/copytrading-styles";
import { Box, duration } from "@mui/material";
import React, { useState } from "react";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { BlueButton } from "@/styles/Buttons";
import OtpModal from "@/components/modals/otpModal";
import { useRouter } from "next/router";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import withAuth from "@/wraps/withAuth";

const PeopleAreEarning = () => {
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [OtpValue, setOtpValue] = useState("");
  const router = useRouter();

  const toggleOtpWithdrawModal = (newOpen: boolean) => () => {
    setIsOtpModalOpen(newOpen);
  };

  const handlePersonClick = () => {
    router.push("/copytrading/tradeSingle");
  };

  const traders = [
    {
      name: "Daniel",
      setups: "",
      duration: "3 M",
      wins: "26",
      losses: "3",
      followers: "10",
      breakEven: "1",
      winrate: "90%",
    },
    {
      name: "Severin",
      setups: "40",
      duration: "2 M",
      wins: "19",
      losses: "0",
      followers: "10",
      breakEven: "1",
      winrate: "90%",
    },
    {
      name: "BVR",
      setups: "28",
      duration: "2 M",
      wins: "19",
      losses: "0",
      followers: "10",
      breakEven: "1",
      winrate: "90%",
    },
  ];

  return (
    <DefaultLayout>
      <PeopleEarninWrapper>
        <h1>People are earning</h1>
        <EarninContainer>
          {traders.map((trader, index) => {
            return (
              <Box
                className="people-earning"
                onClick={() => handlePersonClick()}
              >
                <Box className="individual-earning">
                  <img
                    src="https://source.unsplash.com/1000x1000/?woman"
                    alt="person"
                  />
                  <Box className="name_amount">
                    <header>{trader.name}</header>
                    <span>{trader.winrate} of Kes. 20,000</span>
                  </Box>
                </Box>
                <Box className="timer_box">
                  <AccessTimeIcon sx={{ color: "#0063F5", fontSize: "16px" }} />
                  <span>{trader.duration}</span>
                </Box>
              </Box>
            );
          })}
        </EarninContainer>
      </PeopleEarninWrapper>
    </DefaultLayout>
  );
};

export default withAuth(PeopleAreEarning);
