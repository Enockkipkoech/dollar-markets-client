import React from "react";
import DefaultLayout from "@/components/layouts";
import { BlueButton } from "@/styles/Buttons";
import { Box } from "@mui/material";
import { RampInstantSDK } from "@ramp-network/ramp-instant-sdk";

const index = () => {
  const openRamp = async (isClose = false) => {
    const instant = new RampInstantSDK({
      hostAppName: "Dollars App",
      hostLogoUrl: "https://app.dollarapp.me/logo.svg",
      hostApiKey: "your_host_api_key",
      enabledFlows: ["ONRAMP", "OFFRAMP"],
    });

    if (isClose) {
      instant.close();
    }
    instant.show();
  };
  return (
    <DefaultLayout>
      <Box>
        <BlueButton onClick={() => openRamp(false)}>Click Me</BlueButton>
      </Box>
    </DefaultLayout>
  );
};

export default index;
