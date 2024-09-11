import React, { useEffect, useState } from "react";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import { OrderCreatedContainer, ToChatBtn } from "@/styles/instant-styles";
import CircleIcon from "@mui/icons-material/Circle";
import { Box, Button, styled, useTheme } from "@mui/material";
import { BlueButton } from "@/styles/Buttons";
import OrderCompletedModal from "@/components/modals/orderCompletedModal";
import OrderCancelledModal from "@/components/modals/orderCancelledModal";
import Link from "next/link";
import toast from "react-hot-toast";

export interface OrderDataProps {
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

interface OrderCreatedProps {
  onClose: () => void;
  orderData: OrderDataProps;
}

const CopyIcon: React.FC<{ handleCopy: () => void }> = ({ handleCopy }) => (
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

const SellOrderCreatedModal: React.FC<OrderCreatedProps> = ({
  onClose,
  orderData,
}) => {
  const initialMinutes = 15;

  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [notifyTime, setNotifyTime] = useState(0);
  const [isOrderCancelledModalOpen, setIsOrderCancelledModalOpen] =
    useState(false);
  const [isOrderCompletedModalOpen, setIsOrderCompletedModalOpen] =
    useState(false);

  useEffect(() => {
    if (!timeLeft) {
      setIsOrderCancelledModalOpen(true);
      return;
    }

    const intervalId = setInterval(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearInterval(intervalId);
  }, [timeLeft]);

  useEffect(() => {
    const intervalId = setInterval(() => setNotifyTime(notifyTime - 1), 1000);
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

  const handleReleaseCrypto = async () => {
    // TODO: Implement releasing crypto by the seller
  };

  return (
    <OrderCreatedContainer>
      <FlexRowItems className="ad-poster-name">
        <h1>{orderData.advertiser}</h1>
        <h6>{orderData.advertiserIsActive ? "Active now" : "Inactive now"}</h6>
        {orderData.advertiserIsActive && (
          <CircleIcon
            sx={{ fontSize: "8px", color: "#2BEF83", ml: "-6px", mt: "1px" }}
          />
        )}
      </FlexRowItems>

      <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
        <div id="" />
        <Link
          href={`https://api.whatsapp.com/send?phone=${orderData.advertiserPhoneNumber.replace(
            "+",
            ""
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ToChatBtn>
            <img src="/WhatsAppIcon.svg" alt="WhatsApp" />
          </ToChatBtn>
        </Link>
      </FlexRowItems>

      <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
        <FlexColumnItems>
          <h2 className="orderTitle">Order Created</h2>
          <span className="desc">The buyer pays in 15 min</span>
        </FlexColumnItems>
        <FlexColumnItems>
          <span className="payWithin">Time</span>
          <span className="timeLeft">{formatTime()}</span>
        </FlexColumnItems>
      </FlexRowItems>

      <OrderDetailRow
        label="Order ID"
        value={orderData.orderId}
        onCopy={() => handleCopy(orderData.orderId)}
      />
      <OrderDetailRow label="Unit Price" value={`Kes ${orderData.unitPrice}`} />
      <OrderDetailRow
        label="Quantity"
        value={`${Number(orderData.orderAmount).toFixed(2)} USDT`}
      />
      <OrderDetailRow
        label="Order Amount"
        value={`Kes ${orderData.quantity}`}
      />
      <OrderDetailRow label="Payment Method" value={orderData.paymentMethod} />

      <Box sx={{ mt: "20px" }}>
        <BlueButton
          sx={{
            textTransform: "capitalize",
            fontSize: "14px",
            fontWeight: 400,
            borderRadius: "5px",
          }}
          disabled={notifyTime > 0}
          onClick={() => {
            handleReleaseCrypto();
            setIsOrderCompletedModalOpen(true);
          }}
        >
          Funds received? Release Crypto
        </BlueButton>
        <CancelButton onClick={onClose}>Cancel</CancelButton>
      </Box>

      {isOrderCompletedModalOpen && (
        <OrderCompletedModal
          onClose={() => setIsOrderCompletedModalOpen(false)}
          orderMessage={`Your order #${
            orderData.orderId
          } was completed and ${Number(orderData.orderAmount).toFixed(
            2
          )} USDT was credited to the seller's account.`}
        />
      )}

      {isOrderCancelledModalOpen && (
        <OrderCancelledModal
          onClose={() => setIsOrderCancelledModalOpen(false)}
          cancelOrderMessage="The order was closed by the system because it timed out. If this was a mistake, please contact the seller."
        />
      )}
    </OrderCreatedContainer>
  );
};

const OrderDetailRow: React.FC<{
  label: string;
  value: string;
  onCopy?: () => void;
}> = ({ label, value, onCopy }) => (
  <FlexRowItems sx={{ justifyContent: "space-between", mt: "10px" }}>
    <span className="desc">{label}</span>
    <span className="text" style={{ display: "flex", gap: "6px" }}>
      {value}
      {onCopy && <CopyIcon handleCopy={onCopy} />}
    </span>
  </FlexRowItems>
);

const CancelButton = styled(Button)({
  textTransform: "none",
  color: "#575B66",
  borderRadius: "2px",
  width: "100%",
  height: "50px",
  marginTop: "10px",
});

export default SellOrderCreatedModal;
