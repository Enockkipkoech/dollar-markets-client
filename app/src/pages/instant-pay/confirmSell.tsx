import React, { useState } from "react";
import {
  ConfirmOrderBtn,
  InputField,
  SelectPaymentMethods,
  SellCrypotContainer,
  USDTMaxBox,
} from "./sellCrypto";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import toast from "react-hot-toast";
import { CheckBoxesContainer, GetListedBtn } from "@/styles/instant-styles";
import { Box, styled } from "@mui/material";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import { useRouter } from "next/router";
import { orderDataProps } from "./buyOrderCreated";
import SellOrderCreatedModal from "./sellOrderCreated";
import CircleIcon from "@mui/icons-material/Circle";

interface ConfirmSellProps {
  cryptoAmount: string;
  setCryptoAmount: React.Dispatch<React.SetStateAction<string>>;
  paymentMethod: { label: string; image: string }; // Specific type instead of any
  onClose: () => void;
}

const YouWillReceive: React.FC<{ localCurrency: number; Symbol: string }> = ({
  localCurrency,
  Symbol,
}) => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: "10px",
      span: {
        fontSize: "12px",
        fontFamily: "DM Sans",
        fontWeight: "400",
        color: "#575B66",
      },
    }}
  >
    <span>You&apos;ll receive</span>
    <span>
      {localCurrency.toFixed(2)} {Symbol}
    </span>
  </Box>
);

const ConfirmSell: React.FC<ConfirmSellProps> = ({
  cryptoAmount,
  setCryptoAmount,
  paymentMethod,
  onClose,
}) => {
  const router = useRouter();
  const [orderCreated, setOrderCreated] = useState(false);
  const [orderData, setOrderData] = useState<orderDataProps>({
    advertiserPhoneNumber: "",
    orderId: "",
    advertiser: "",
    advertiserIsActive: false,
    orderAmount: "",
    unitPrice: "",
    quantity: "",
    paymentMethod: "",
    paymentUrl: "",
  });

  const handleConfirmOrder = () => {
    if (cryptoAmount.trim() === "") {
      toast.error("Please enter USDT amount to sell");
      return;
    }
    if (!paymentMethod) {
      toast.error("Please select a payment method");
      return;
    }

    toast.success("Order created");
    setOrderData({
      advertiserPhoneNumber: "0712345678",
      orderId: "123456",
      advertiser: "Eqam Capital",
      advertiserIsActive: true,
      orderAmount: cryptoAmount,
      unitPrice: "130",
      quantity: "10000",
      paymentMethod: paymentMethod.label,
      paymentUrl: "https://example.com",
    });
    setOrderCreated(true);
  };

  return (
    <SellCrypotContainer
      sx={{
        position: "absolute",
        width: "100%",
        minHeight: "100%",
        padding: "20px 22px 0 22px",
        top: "0",
        left: "0",
        background: "#131316",
        zIndex: 1,
      }}
    >
      {!orderCreated ? (
        <>
          <label>
            <ArrowBackIcon
              sx={{
                position: "absolute",
                color: "#D6FC3E",
                left: "0",
                cursor: "pointer",
              }}
              onClick={onClose}
            />
            Sell Crypto
          </label>
          <InputField>
            <input
              type="text"
              placeholder="0.00"
              value={cryptoAmount}
              onChange={(e) => setCryptoAmount(e.target.value)}
            />
          </InputField>
          <USDTMaxBox>
            <span>USDT</span>
            <div className="divider"></div>
            <span className="max">Max</span>
          </USDTMaxBox>
          <SelectPaymentMethods
            sx={{
              ".select_box": {
                padding: "8px",
              },
            }}
          >
            <Box className="select_box">
              <CheckBoxesContainer>
                <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <img src={paymentMethod.image} alt={paymentMethod.label} />
                  {paymentMethod.label}
                </Box>
                <span>Selected {">"}</span>
              </CheckBoxesContainer>
            </Box>
          </SelectPaymentMethods>
          <YouWillReceive localCurrency={1000} Symbol="KES" />

          <AvailableContainer>
            <FlexRowItems
              sx={{ justifyContent: "space-between", alignItems: "center" }}
            >
              <FlexColumnItems>
                <span className="grayFade">
                  Available: <span>0.00 USDT</span>
                </span>
                <span className="grayFade">
                  Limit <span>0.00 USDT</span>
                </span>
              </FlexColumnItems>

              <GetListedBtn onClick={() => router.push("/instant-pay/topup")}>
                Top Up
              </GetListedBtn>
            </FlexRowItems>

            <FlexRowItems sx={{ mt: "20px", justifyContent: "space-between" }}>
              <span className="grayFade">Seller Status</span>
              <span className="grayFade">
                <CircleIcon
                  sx={{
                    fontSize: "8px",
                    color: "#2BEF83",
                    mr: "5px",
                    mt: "1px",
                  }}
                />
                Online
              </span>
            </FlexRowItems>
          </AvailableContainer>

          <ConfirmOrderBtn
            sx={{ mt: "50px" }}
            onClick={handleConfirmOrder}
            disabled={
              cryptoAmount.trim() === "" ||
              Number(cryptoAmount) <= 0 ||
              !paymentMethod
            }
          >
            Confirm
          </ConfirmOrderBtn>
        </>
      ) : (
        <SellOrderCreatedModal
          onClose={() => setOrderCreated(false)}
          orderData={orderData}
        />
      )}
    </SellCrypotContainer>
  );
};

export default ConfirmSell;

const AvailableContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  padding: "15px",
  background: "#18181C",
  marginTop: "10px",
  borderRadius: "4px",
  ".amount": {
    fontFamily: "Montserrat",
    fontSize: "14px",
    fontWeight: "600",
    color: "#FFFFFF",
  },
  ".grayFade": {
    fontFamily: "Montserrat",
    fontSize: "10px",
    fontWeight: "400",
    color: "#707070",
    marginRight: "5px",
    span: {
      color: "#FFFFFF",
      fontWeight: "500",
    },
  },
});
