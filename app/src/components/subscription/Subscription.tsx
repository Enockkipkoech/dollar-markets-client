import React, { useState } from "react";
import {
  SubRow,
  SubscriptionContainer,
  SubscriptionWrapper,
  TextContainer
} from "@/styles/subscriptionStyles";
import { Box, CircularProgress } from "@mui/material";
import SubscriptionModal from "../modals/subscriptionModal";
import DefaultLayout from "../layouts";
import { useMutation } from "@apollo/client";
import { RATES_SUBSCRIPTION } from "@/queries/rates";
import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import AuthRequireWrapper from "../layouts/AuthRequireWrapper";
import SuccessCardPayment from "../modals/successCardPayment";

const Subscription = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
  const token = Cookies.get("token");
  const decoded: any = token ? jwtDecode(token) : null;
  const phone = decoded?.phone;
  const router = useRouter();
  const [paymentData] = useMutation(RATES_SUBSCRIPTION);

  const handleSubscribe = () => {
    setIsModalOpen(true);
  };

  const handlePayment = async (paymentMethod: string) => {
    setSelectedPaymentMethod(paymentMethod);
    setIsModalOpen(false);
    setIsLoading(true);

    try {
      const response = await paymentData({
        variables: {
          data: { payment_method: paymentMethod, phone: String(phone) }
        }
      });

      console.log("response", response.data.subscribeToPlan.status);
      if (response.data.subscribeToPlan.status === "success") {
        toast.success("Wait for Mpesa pop up then enter your pin", {
          duration: 5000
        });

        // Simulating a delay to represent pending status, if needed
        setTimeout(() => {
          setIsLoading(false);
          setShowSuccessMessage(true); // Show success message
          // Router push is delayed to allow the user to see the success message
          setTimeout(() => {
            router.push("/landing/singleProduct");
          }, 3000);
        }, 15000);
      } else if (response.data.subscribeToPlan.status !== "success") {
        toast.error(response.data.subscribeToPlan.msg);
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Subscription failed:", error);
      toast.error("Subscription failed. Please try again.");
      setIsLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  const handleCloseSuccessMessage = () => {
    setShowSuccessMessage(false);
  };

  return (
    <DefaultLayout>
      <AuthRequireWrapper>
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
                background: "#D6FC3E",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#131316",
                fontWeight: "500",
                marginTop: "20px",
                cursor: "pointer"
              }}
            >
              {isLoading ? (
                <CircularProgress sx={{ color: "#131316", width: "20px" }} />
              ) : (
                "Pay"
              )}
            </Box>

            {isModalOpen && (
              <SubscriptionModal
                onClose={handleCloseModal}
                handlePaymentChange={handlePayment}
              />
            )}

            {showSuccessMessage && (
              <SuccessCardPayment
                onClose={handleCloseSuccessMessage}
                successMessage="Your subscription was successful! You will be redirected shortly."
              />
            )}
          </SubscriptionWrapper>
        </SubscriptionContainer>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default Subscription;
