import DefaultLayout from "@/components/layouts";
import withAuth from "@/wraps/withAuth";
import React, { useState } from "react";
import {
  CancelBtn,
  ConfirmBtn,
  CountrySelectionModal,
  DepositWithdrawContainer,
  InputField,
  SelectedCountry,
} from "./deposit";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import { Box } from "@mui/material";
import { SelectItems } from "../instant-pay/sellCrypto";
import toast from "react-hot-toast";
import DepositWithdrawConfirmationModal from "@/components/modals/deposit-withdraw";
import { countriesData, PaymentCountry } from "@/utils/ip-info";

interface WithdrawFiatProps {
  onClose: () => void;
  amount: string;
  setAmount: React.Dispatch<React.SetStateAction<string>>;
}

const WithdrawFiat: React.FC<WithdrawFiatProps> = ({
  onClose,
  amount,
  setAmount,
}) => {
  const [selectedCountry, setSelectedCountry] = useState<PaymentCountry | null>(
    countriesData[0]
  );
  const [selectCountryModal, setSelectCountryModal] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState(false);
  const [orderData, setOrderData] = useState<any>({
    advertiserPhoneNumber: "",
    orderId: "",
    advertiser: "",
    advertiserIsActive: false,
    orderAmount: "",
    unitPrice: "",
    quantity: "",
  });
  const [phone, setPhone] = useState("");

  //handleConfirmOrder
  const handleConfirmOrder = () => {
    try {
      if (phone.trim() === "") {
        toast.error("Please enter phone number");
        return;
      }

      //TODO: Implement phone number validation
      if (phone.trim().length < 10) {
        toast.error("Please enter a valid phone number");
        return;
      }

      //check if amount is empty
      if (amount.trim() === "" || Number(amount) === 0) {
        toast.error("Please enter amount to withdraw");
        return;
      }

      //TODO: Implement order creation
      setOrderData({
        advertiserPhoneNumber: phone,
        orderId: "123456",
        advertiser: "John Doe",
        advertiserIsActive: true,
        orderAmount: "200",
        unitPrice: "1",
        quantity: "200",
      });

      //open confirmation modal
      setConfirmationModal(true);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DefaultLayout>
      {!confirmationModal && (
        <DepositWithdrawContainer>
          <SelectItems sx={{ ".select_box": { padding: "8px" } }}>
            <SelectedCountry
              selectedCountry={selectedCountry}
              onClick={() => setSelectCountryModal(true)}
            />
          </SelectItems>

          <Box className="Sub_box" sx={{ marginTop: "75px !important" }}>
            <h1>Withdraw</h1>
            <label>Recepient's Phone Number</label>
            <InputField sx={{ mb: "20px" }}>
              <input
                placeholder={selectedCountry?.CountryCode || ""}
                type="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </InputField>
            <label>Amount</label>
            <InputField>
              <input
                type="number"
                placeholder="Enter Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </InputField>
          </Box>

          <Box className="Sub_box" sx={{ marginTop: "50px !important" }}>
            <FlexColumnItems>
              <FlexRowItems sx={{ justifyContent: "space-between" }}>
                <FlexColumnItems>
                  <label>1USD : 129.34 KES</label>
                  <label>You'll receive: 200 USDT</label>
                </FlexColumnItems>
              </FlexRowItems>
              <label style={{ marginTop: "30px" }}>Transaction fee: 1%</label>
            </FlexColumnItems>
          </Box>
          <ConfirmBtn
            onClick={handleConfirmOrder}
            disabled={
              phone.trim() === "" || amount.trim() === "" || Number(amount) <= 0
            }
          >
            Proceed
          </ConfirmBtn>
          <CancelBtn>Cancel</CancelBtn>
        </DepositWithdrawContainer>
      )}

      {selectCountryModal && (
        <CountrySelectionModal
          onClose={() => setSelectCountryModal(false)}
          setSelectedCountry={setSelectedCountry}
        />
      )}
      {confirmationModal && (
        <DepositWithdrawConfirmationModal
          onClose={() => setConfirmationModal(false)}
          orderData={orderData}
        />
      )}
    </DefaultLayout>
  );
};

export default withAuth(WithdrawFiat);
