import { Box, ClickAwayListener, styled, useTheme } from "@mui/material";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { BlackTypo, GreyTypo } from "@/styles/Typos";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import CloseSharpIcon from "@mui/icons-material/CloseSharp";

export interface PaymentMethodProps {
  id: string;
  name: string;
  category: string;
  countryId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  __typename: string;
}

const InnerBoxWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  position: "relative",
  width: "350px",
  height: "315px",
  backgroundColor:
    theme.palette.mode === "dark"
      ? theme.palette.background.default
      : "#FFFFFF",
  borderRadius: "16px",
  fontFamily: "Inter",
  padding: "35px 20px",
  header: {
    fontSize: "11px",
    fontWeight: "400",
    color: "#9B9B9B",
  },
  [theme.breakpoints.down("sm")]: {
    width: "90vw",
    height: "auto",
  },
  ".img-close": {
    position: "absolute",
    right: "15px",
    top: "20px",
  },
}));

interface SelectPaymentMethodModalProps {
  onClose: () => void;
  handlePaymentChange: (paymentMethod: string) => void;
  paymentMethods?: PaymentMethodProps[];
  setPaymentMethodId: React.Dispatch<React.SetStateAction<string>>;
}

const PaymentOption = ({
  paymentMethod,
  paymentMethodId,
  onClick,
  isRecommended,
  setPaymentMethodId,
}: {
  paymentMethod: string;
  paymentMethodId?: string;
  onClick: (paymentMethod: string) => void;
  isRecommended: boolean;
  setPaymentMethodId: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const theme = useTheme();
  return (
    <Box
      sx={{
        p: "18px 10px 18px 10px",
        background: theme.palette.mode === "dark" ? "" : "#fff",
        mt: isRecommended ? "15px" : "20px",
        display: "flex",
        borderRadius: "5px",
        justifyContent: "space-between",
        width: "100%",
        border: `1px solid ${theme.palette.cardBorder.default}`,
      }}
      onClick={() => {
        onClick(paymentMethod);
        setPaymentMethodId(paymentMethodId || ""); // Provide a default value for paymentMethodId
      }}
    >
      <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        <Box>
          <Image
            src={
              paymentMethod === "mpesa"
                ? "/mpesa.png"
                : paymentMethod == "wallet"
                ? "/Wallet.svg"
                : "/card.svg"
            }
            width={53}
            height={21}
            alt=""
          />
        </Box>
        <BlackTypo>
          {paymentMethod === "mpesa"
            ? "Pay with M-Pesa"
            : paymentMethod === "card"
            ? "Pay with card"
            : "Pay with Wallet"}
        </BlackTypo>
      </Box>
      {isRecommended && (
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <GreyTypo>Recommended</GreyTypo>
          <KeyboardArrowRightIcon
            sx={{ color: "#6C757D", height: "14.07px", width: "14.9px" }}
          />
        </Box>
      )}
    </Box>
  );
};

const SelectPaymentMethodModal: React.FC<SelectPaymentMethodModalProps> = ({
  onClose,
  handlePaymentChange,
  paymentMethods,
  setPaymentMethodId,
}) => {
  const theme = useTheme();

  //check if payment methods include mpesa
  const hasMpesa = paymentMethods?.some((method) =>
    method.name.toLowerCase().includes("m-pesa")
  );

  //check if payment methods include card
  const hasCard = paymentMethods?.some((method) =>
    method.name.toLowerCase().includes("card")
  );

  //check if the payment method include wallet
  const hasWallet = paymentMethods?.some((method) =>
    method.name.toLowerCase().includes("wallet")
  );

  return (
    <Box
      sx={{
        backdropFilter: "blur(1px)",
        backgroundColor: "#00000040",
        display: "flex",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 102,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ClickAwayListener onClickAway={onClose}>
        <InnerBoxWrapper>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              padding: "0 10px",
            }}
          >
            <header>Payment Method</header>
            <CloseSharpIcon
              onClick={onClose}
              className="img-close"
              sx={{ color: "#415156" }}
            />
          </Box>
          {hasMpesa && (
            <PaymentOption
              paymentMethod="mpesa"
              onClick={handlePaymentChange}
              isRecommended={true}
              paymentMethodId={
                paymentMethods?.find((method) =>
                  method.name.toLowerCase().includes("m-pesa")
                )?.id
              }
              setPaymentMethodId={setPaymentMethodId}
            />
          )}
          {hasCard && (
            <PaymentOption
              paymentMethod="card"
              onClick={handlePaymentChange}
              isRecommended={false}
              paymentMethodId={
                paymentMethods?.find((method) =>
                  method.name.toLowerCase().includes("card")
                )?.id
              }
              setPaymentMethodId={setPaymentMethodId}
            />
          )}
          {hasWallet && (
            <PaymentOption
              paymentMethod="wallet"
              onClick={handlePaymentChange}
              isRecommended={false}
              paymentMethodId={
                paymentMethods?.find((method) =>
                  method.name.toLowerCase().includes("wallet")
                )?.id
              }
              setPaymentMethodId={setPaymentMethodId}
            />
          )}
        </InnerBoxWrapper>
      </ClickAwayListener>
    </Box>
  );
};

export default SelectPaymentMethodModal;
