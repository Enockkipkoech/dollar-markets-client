import {
  SubRow,
  SubscriptionContainer,
  SubscriptionWrapper,
  TextContainer
} from "@/styles/subscriptionStyles";
import { Box } from "@mui/material";
import React, { useState } from "react";
import SubscriptionModal from "../modals/subscriptionModal";
import CommonButton from "../commonBtn";
import DefaultLayout from "../layouts";

const Subscription = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubscribe = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handlePaymentChange = (paymentMethod: string) => {
    console.log(`Selected payment method: ${paymentMethod}`);
    setIsModalOpen(false);
  };
  return (
    <DefaultLayout>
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
              <span className="dollar-cut">$9.99</span>
              <span className="dollar">$4.99</span>
            </Box>
            <Box className="monthly">monthly</Box>
          </SubRow>

          <TextContainer>
            <span className="text">This package renews automatically.</span>
            <span className="text">Cancel anytime.</span>
          </TextContainer>

          <Box
            onClick={handleSubscribe}
            sx={{
              width: "90%",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#175CE1",
              borderRadius: "8px",
              fontSize: "12px",
              color: "#fff",
              fontWeight: "500",
              marginTop: "20px"
            }}
          >
            Pay
          </Box>

          {isModalOpen && (
            <SubscriptionModal
              onClose={handleCloseModal}
              handlePaymentChange={handlePaymentChange}
            />
          )}
        </SubscriptionWrapper>
      </SubscriptionContainer>
    </DefaultLayout>
  );
};

export default Subscription;
