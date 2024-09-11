import React from "react";
import DefaultLayout from "@/components/layouts";
import withAuth from "@/wraps/withAuth";
import { Box, Button, styled } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter } from "next/router";
import { CheckBoxesContainer, StyledCheckBox } from "@/styles/instant-styles";
import toast from "react-hot-toast";
import ConfirmSell from "./confirmSell";

// Payment methods data
const paymentMethods = [
  { method: "MPESA", label: "MPESA", image: "/mpesa.png", recommended: true },
  { method: "Card", label: "Card", image: "/mastercard.png" },
  { method: "MoonPay", label: "MoonPay", image: "/moonpay.png" },
  { method: "Ramp", label: "Ramp", image: "/ramp.png" },
];

const SellCrypto = () => {
  const router = useRouter();

  // State to store the entered crypto amount and selected payment method object
  const [cryptoAmount, setCryptoAmount] = React.useState("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = React.useState<{
    method: string;
    label: string;
    image: string;
    recommended?: boolean;
  } | null>(null);
  const [confirmOrderModal, setConfirmOrderModal] = React.useState(false);

  // Open confirmation modal if inputs are valid
  const handleConfirmOrderModal = () => {
    if (!cryptoAmount.trim()) {
      toast.error("Please enter USDT amount to sell");
      return;
    }
    if (!selectedPaymentMethod) {
      toast.error("Please select a payment method");
      return;
    }
    setConfirmOrderModal(true);
  };

  // Handle payment method selection and store the entire object
  const handlePaymentMethodChange = (methodObj) => {
    setSelectedPaymentMethod((prev: any) =>
      prev?.method === methodObj.method ? null : methodObj
    );
  };

  return (
    <DefaultLayout>
      <SellCrypotContainer>
        <label>
          <ArrowBackIcon
            sx={{
              position: "absolute",
              color: "#D6FC3E",
              left: 0,
              cursor: "pointer",
            }}
            onClick={() => router.back()}
          />
          Sell Crypto
        </label>

        <InputField>
          <input
            type="number"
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

        <SelectItems>
          <label>Select Payment Method</label>
          <Box className="select_box">
            {paymentMethods.map((methodObj, index) => (
              <CheckBoxesContainer
                key={index}
                onClick={() => handlePaymentMethodChange(methodObj)}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <img src={methodObj.image} alt={methodObj.label} />
                  {methodObj.label}
                </Box>
                {methodObj.recommended && <span>Recommended {">"}</span>}
                <StyledCheckBox
                  checked={selectedPaymentMethod?.method === methodObj.method}
                />
              </CheckBoxesContainer>
            ))}
          </Box>
        </SelectItems>

        <ConfirmOrderBtn
          onClick={handleConfirmOrderModal}
          disabled={
            cryptoAmount.trim() === "" ||
            Number(cryptoAmount) <= 0 ||
            isNaN(Number(cryptoAmount)) ||
            !selectedPaymentMethod
          }
        >
          Place Order
        </ConfirmOrderBtn>
      </SellCrypotContainer>

      {confirmOrderModal && (
        <ConfirmSell
          onClose={() => setConfirmOrderModal(false)}
          cryptoAmount={cryptoAmount}
          setCryptoAmount={setCryptoAmount}
          paymentMethod={selectedPaymentMethod} // Pass selected payment method as an object
        />
      )}
    </DefaultLayout>
  );
};

export default withAuth(SellCrypto);

export const SellCrypotContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  //   justifyContent: "center",
  width: "100%",
  fontFamily: "DM Sans",
  position: "relative",
  //   height: "calc(100vh - 155px)",

  label: {
    position: "relative",
    fontSize: "18px",
    textAlign: "center",
    fontWeight: "400",
  },
}));

export const InputField = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  width: "100%",
  height: "50px",
  marginTop: "60px",
  input: {
    fontFamily: "DM Sans",
    outline: "none",
    border: "none",
    background: "transparent",
    color: "white",
    fontSize: "40px",
    textAlign: "center",
    "::placeholder": {
      color: "##575B66",
      fontSize: "40px",
    },
  },
}));

export const USDTMaxBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  width: "100px",
  gap: "10px",
  fontFamily: "DM Sans",
  margin: "5px auto",

  ".divider": {
    width: "1px",
    height: "16px",
    background: "#575B66",
  },

  span: {
    color: "#575B66",
    fontSize: "14px",
  },

  ".max": {
    color: "#D6FC3E",
    fontSize: "14px",
    cursor: "pointer",
    padding: "4px",
  },
}));

export const SelectItems = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  width: "100%",
  marginTop: "35px",

  label: {
    fontSize: "14px",
    textAlign: "center",
    fontWeight: "400",
    color: "#575B66",
  },

  ".select_box": {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    padding: "20px 15px",
    background: "#18181C",
    borderRadius: "5px",
    marginTop: "10px",
  },
}));

export const ConfirmOrderBtn = styled(Button)(() => ({
  textTransform: "none",
  fontFamily: "DM Sans",
  fontSize: "14px",
  fontWeight: "400",
  color: "#131316",
  background: "#D6FC3E",
  width: "85%",
  height: "45px",
  margin: "20px auto",

  ":disabled": {
    background: "#1C1C21",
    color: "#575B66",
  },

  ":hover": {
    background: "#D6FC3E",
  },
}));
