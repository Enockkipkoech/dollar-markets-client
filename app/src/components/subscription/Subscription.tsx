import {
  SubRow,
  SubscriptionContainer,
  SubscriptionWrapper
} from "@/styles/subscriptionStyles";
import { Box } from "@mui/material";
import React from "react";

const Subscription = () => {
  return (
    <SubscriptionContainer>
      <SubscriptionWrapper>
        <Box className="heading">Monthly Access</Box>
        <SubRow>
          <Box
            sx={{
              display: "flex",
              gap: "10px"
            }}
          >
            <Box className="dollar-cut">$9.99</Box>
            <Box className="dollar">$4.99</Box>
          </Box>
          <Box className="monthly">monthly</Box>
        </SubRow>
      </SubscriptionWrapper>
    </SubscriptionContainer>
  );
};

export default Subscription;
