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

const Subscription = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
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

      console.log("response", response);

      if (response.data.subscribeToPlan.status === "success") {
        toast.success("Wait for Mpesa pop up", {
          duration: 5000
        });

        // Simulating a delay to represent pending status, if needed
        setTimeout(() => {
          setIsLoading(false);
          router.push("/landing/singleProduct");
          console.log("Subscription successful!", response.data);
        }, 5000); // Adjust the delay as necessary
      } else if (response.data.subscribeToPlan.status !== "success") {
        toast.error(response.data.subscribeToPlan.msg);
        setIsLoading(false);
      }
<<<<<<< HEAD
    } catch (error) {
=======
    });
    if (response.data.subscribeToPlan.status === "success") {
      // have it pending for 10 seconds

      toast.success("Subscription successful!");
      router.push("/landing/singleProduct");
    } else if (error) {
      // Handle subscription error (e.g., display error message to user)
>>>>>>> edfa0b7229c9ea133b9ddbcb1089d0d5399f3d4d
      console.error("Subscription failed:", error);
      toast.error("Subscription failed. Please try again.");
      setIsLoading(false);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

<<<<<<< HEAD
=======
  const handlePaymentChange = (paymentMethod: string) => {
    setSelectedPaymentMethod(paymentMethod);
    setIsModalOpen(false);
  };
>>>>>>> edfa0b7229c9ea133b9ddbcb1089d0d5399f3d4d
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
              marginTop: "20px",
              cursor: "pointer"
            }}
          >
            {isLoading ? (
              <CircularProgress sx={{ color: "#fff", width: "20px" }} />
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
        </SubscriptionWrapper>
      </SubscriptionContainer>
    </DefaultLayout>
  );
};

export default Subscription;
