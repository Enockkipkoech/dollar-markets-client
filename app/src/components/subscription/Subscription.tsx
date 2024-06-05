import React, { useState } from "react";
import {
  SubRow,
  SubscriptionContainer,
  SubscriptionWrapper,
  TextContainer
} from "@/styles/subscriptionStyles";
import { Box } from "@mui/material";
import SubscriptionModal from "../modals/subscriptionModal";
import DefaultLayout from "../layouts";
import { useMutation } from "@apollo/client";
import { RATES_SUBSCRIPTION } from "@/queries/rates";
import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

const Subscription = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("mpesa");
  const token = Cookies.get("token");
  const decoded: any = token ? jwtDecode(token) : null;
  const phone = decoded?.phone;
  const router = useRouter();
  const [paymentData, { data, error, loading }] =
    useMutation(RATES_SUBSCRIPTION);

  const handleSubscribe = async () => {
    setIsModalOpen(true);

    const response = await paymentData({
      variables: {
        data: { payment_method: selectedPaymentMethod, phone: String(phone) }
      }
    });
    console.log("response", response);
    if (response.data.subscribeToPlan.status === "success") {
      // have it pending for 10 seconds

      toast.success("Subscription successful!");
      router.push("/landing/singleProduct");
      console.log("Subscription successful!", data);
    } else if (error) {
      // Handle subscription error (e.g., display error message to user)
      console.error("Subscription failed:", error);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handlePaymentChange = (paymentMethod: string) => {
    setSelectedPaymentMethod(paymentMethod);
    setIsModalOpen(false);
    console.log("paymentMethod", paymentMethod);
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
