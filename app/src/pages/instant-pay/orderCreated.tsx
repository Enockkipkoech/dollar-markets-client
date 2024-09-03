import React, { useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import {
  OrderCreatedContainer,
  ToChatBtn,
  ViewSellerBtn,
} from "@/styles/instant-styles";
import CircleIcon from "@mui/icons-material/Circle";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import { Box, Button, styled, useTheme } from "@mui/material";
import { BlueButton } from "@/styles/Buttons";
import OrderCompletedModal from "@/components/modals/orderCompletedModal";
import OrderCancelledModal from "@/components/modals/orderCancelledModal";
import Link from "next/link";
import toast from "react-hot-toast";
import { useMutation } from "@apollo/client";
import { NOTIFY_TRANSACTION } from "@/queries/ip2p";

export interface orderDataProps {
  advertiser: string;
  advertiserPhoneNumber: string;
  advertiserIsActive: boolean;
  orderId: string;
  unitPrice: string;
  quantity: string;
  orderAmount: string;
  paymentMethod: string;
  paymentUrl?: string;
}

interface orderCreatedProps {
  onClose: () => void;
  orderData: orderDataProps;
  notifySender: boolean;
}

const CopyIcon = ({ handleCopy }: { handleCopy: () => void }) => {
  return (
    <div onClick={handleCopy}>
      <svg
        width="9"
        height="11"
        viewBox="0 0 9 11"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2.88 0.5H4.827C5.709 0.5 6.408 0.5 6.9545 0.574C7.5175 0.65 7.973 0.81 8.332 1.1705C8.6915 1.531 8.851 1.9885 8.9265 2.5535C9 3.1025 9 3.804 9 4.6895V7.6085C9 8.3625 8.54 9.0085 7.8865 9.2795C7.92 8.8245 7.92 8.187 7.92 7.656V5.151C7.92 4.5105 7.92 3.958 7.861 3.516C7.7975 3.042 7.6545 2.588 7.2875 2.2195C6.9205 1.851 6.468 1.7075 5.996 1.6435C5.556 1.5845 5.006 1.5845 4.3675 1.5845H2.8325C2.1945 1.5845 1.6455 1.5845 1.205 1.6435C1.33701 1.30669 1.56741 1.01745 1.86618 0.813478C2.16496 0.60951 2.51824 0.500271 2.88 0.5Z"
          fill="#707070"
        />
        <path
          d="M7.2 5.1985C7.2 3.8355 7.2 3.154 6.778 2.7305C6.3565 2.307 5.678 2.307 4.32 2.307H2.88C1.5225 2.307 0.8435 2.307 0.4215 2.7305C0 3.154 0 3.8355 0 5.1985V7.6085C0 8.9715 0 9.653 0.4215 10.0765C0.8435 10.5 1.5225 10.5 2.88 10.5H4.32C5.6775 10.5 6.3565 10.5 6.778 10.0765C7.2 9.653 7.2 8.9715 7.2 7.6085V5.1985Z"
          fill="#707070"
        />
      </svg>
    </div>
  );
};

const OrderCreatedModal: React.FC<orderCreatedProps> = ({
  onClose,
  orderData,
  notifySender,
}) => {
  const theme = useTheme();

  let initialMinutes = 15;
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [notifyTime, setNotifyTime] = useState(0);
  const [isOrderCancelledModalOpen, setIsOrderCancelledModalOpen] =
    useState(false);
  const [isOrderCompletedModalOpen, setIsOrderCompletedModalOpen] =
    useState(false);

  useEffect(() => {
    // Exit early when we reach 0
    if (!timeLeft) {
      setIsOrderCancelledModalOpen(true);
      return;
    }

    // Save intervalId to clear the interval when the component re-renders
    const intervalId = setInterval(() => {
      // Decrease time left by one second
      setTimeLeft(timeLeft - 1);
    }, 1000);

    // Clear interval on re-render to avoid memory leaks
    return () => clearInterval(intervalId);
    // Add timeLeft as a dependency to reset the interval when timeLeft changes
  }, [timeLeft]);

  // Notify seller after funds are sent
  useEffect(() => {
    // Save intervalId to clear the interval when the component re-renders
    const intervalId = setInterval(() => {
      // Decrease time left by one second
      setNotifyTime(notifyTime - 1);
    }, 1000);
    // Clear interval on re-render to avoid memory leaks
    return () => clearInterval(intervalId);
  }, [notifyTime]);

  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const handleCopy = (text: string) => {
    if (text) {
      navigator.clipboard.writeText(text);
      toast("Copied");
    }
  };

  const [notifyTx, { data, loading, error }] = useMutation(NOTIFY_TRANSACTION);

  const handleFundsSend = async () => {
    try {
      const response = await notifyTx({
        variables: { where: { invoiceNumber: orderData.orderId } },
      });
      // console.log(response);
      setNotifyTime(5 * 60);
    } catch (error) {
      toast.error("an error accured while processing your request");
    }
  };

  return (
    <OrderCreatedContainer>
      <FlexRowItems className="ad-poster-name">
        <h1>{orderData?.advertiser}</h1>
        {orderData?.advertiserIsActive ? (
          <h6>Active now</h6>
        ) : (
          <h6>Inactive now</h6>
        )}
        {orderData?.advertiserIsActive && (
          <CircleIcon
            sx={{ fontSize: "8px", color: "#2BEF83", ml: "-6px", mt: "1px" }}
          />
        )}
      </FlexRowItems>

      <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
        {orderData?.paymentUrl && (
          <Link href={`${orderData.paymentUrl}`} target="_blank">
            <ViewSellerBtn
              sx={{
                background: theme.palette.secondary.main,
                color: theme.palette.textDisabled.default,
              }}
            >
              Follow Link
              <ArrowForwardIosSharpIcon sx={{ fontSize: "10px" }} />
            </ViewSellerBtn>
          </Link>
        )}

        <div id="//this will be replced with above ViewSellerBtn" />
        <Link
          href={`https://api.whatsapp.com/send?phone=${orderData?.advertiserPhoneNumber.replace(
            "+",
            ""
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ToChatBtn>
            <img src="/WhatsAppIcon.svg" />
          </ToChatBtn>
        </Link>
      </FlexRowItems>

      <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
        <h2 className="orderTitle">Order Created</h2>
        {orderData?.paymentMethod !== "wallet" && (
          <FlexColumnItems>
            <span className="payWithin">Pay Within</span>
            <span className="timeLeft">{formatTime()}</span>
          </FlexColumnItems>
        )}
      </FlexRowItems>

      <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
        <span className="text" style={{ width: "fit-content" }}>
          Order ID
        </span>
        <span
          className="desc"
          style={{ display: "flex", gap: "10px", alignItems: "center" }}
        >
          {orderData?.orderId}
          <CopyIcon handleCopy={() => handleCopy(orderData?.orderId)} />
        </span>
      </FlexRowItems>
      <FlexRowItems sx={{ justifyContent: "space-between", mt: "10px" }}>
        <span className="text">Unit Price</span>
        <span className="desc">{orderData?.unitPrice}</span>
      </FlexRowItems>
      <FlexRowItems sx={{ justifyContent: "space-between", mt: "10px" }}>
        <span className="text">Quantity</span>
        <span className="desc">
          {Number(orderData?.quantity).toFixed(2)} USDT
        </span>
      </FlexRowItems>
      <FlexRowItems sx={{ justifyContent: "space-between", mt: "10px" }}>
        <span className="text">Order amount</span>
        <span className="desc">Kes {orderData?.orderAmount}</span>
      </FlexRowItems>
      <FlexRowItems sx={{ justifyContent: "space-between", mt: "10px" }}>
        <span className="text">Payment method</span>
        <span className="desc">{orderData?.paymentMethod}</span>
      </FlexRowItems>

      <Box sx={{ mt: notifySender ? "100px" : "50px" }}>
        {notifySender && (
          <BlueButton
            sx={{ textTransform: "capitalize" }}
            disabled={notifyTime > 0}
            onClick={() => {
              handleFundsSend();
              setIsOrderCompletedModalOpen(true);
            }}
          >
            Funds sent, Notify seller
          </BlueButton>
        )}

        <CancelButton onClick={onClose}>Cancel</CancelButton>
      </Box>

      {/*TODO: Render After sender releases*/}
      {isOrderCompletedModalOpen && (
        <OrderCompletedModal
          onClose={() => setIsOrderCompletedModalOpen(false)}
          orderMessage={`Your order #${
            orderData.orderId
          } was completed and ${Number(orderData?.quantity).toFixed(
            2
          )} USDT credited to your account.`}
        />
      )}

      {/*Rendered After timeout*/}
      {isOrderCancelledModalOpen && (
        <OrderCancelledModal
          onClose={() => setIsOrderCancelledModalOpen(false)}
          cancelOrderMessage="The order was closed by the system because it
          timed out and. If this was a mistake, please contact 
          the seller."
        />
      )}
    </OrderCreatedContainer>
  );
};

export default OrderCreatedModal;

const CancelButton = styled(Button)(({ theme }) => ({
  display: "flex",
  textTransform: "none",
  fontFamily: "Inter",
  fontSize: "14px",
  fontWeight: "400",
  color:
    theme.palette.mode === "dark" ? theme.palette.secondary.main : "#000000B2",
  marginTop: "20px",
  background: "transparent",
  position: "relative",
  left: "50%",
  transform: "translateX(-50%)",
  ":hover": {
    background: "transparent",
  },
}));
