import React, { useState } from "react";
import DefaultLayout from "@/components/layouts";
import withAuth from "@/wraps/withAuth";
import { Box, ClickAwayListener, IconButton, styled } from "@mui/material";
import { SelectItems } from "../instant-pay/sellCrypto";
import { CheckBoxesContainer } from "@/styles/instant-styles";
import { BlueButton } from "@/styles/Buttons";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useRouter } from "next/router";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import toast from "react-hot-toast";
import DepositWithdrawConfirmationModal from "@/components/modals/deposit-withdraw";

export const countriesData = [
  { name: "Kenya", image: "/kenya.png", code: "KE", CountryCode: "+254" },
  { name: "Rwanda", image: "/rwanda.png", code: "RW", CountryCode: "+250" },
  { name: "Uganda", image: "/uganda.png", code: "UG", CountryCode: "+256" },
  { name: "Tanzania", image: "/tanzania.png", code: "TZ", CountryCode: "+255" },
];

// Helper component for the selected country display
export const SelectedCountry = ({
  selectedCountry,
  onClick,
}: {
  selectedCountry: { name: string; image: string } | null;
  onClick: () => void;
}) => (
  <Box className="select_box">
    <CheckBoxesContainer onClick={onClick}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "5px",
          color: "#fff",
          fontSize: "14px",
          fontWeight: "bold",
          img: {
            width: "30px",
            maxHeight: "30px",
            borderRadius: "50%",
          },
        }}
      >
        <img src={selectedCountry?.image} alt={selectedCountry?.name} />
        {selectedCountry?.name}
      </Box>
      <span>Change {">"}</span>
    </CheckBoxesContainer>
  </Box>
);

// Helper component for the country selection modal
export const CountrySelectionModal = ({
  onClose,
  setSelectedCountry,
}: {
  onClose: () => void;
  setSelectedCountry: any;
}) => (
  <Box
    sx={{
      position: "absolute",
      width: "100%",
      height: "100%",
      padding: "20px 22px 0 22px",
      top: "0",
      left: "50%",
      transform: "translateX(-50%)",
      background: "#131316E5", // 90% opacity
      zIndex: 999,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <ClickAwayListener onClickAway={onClose}>
      <SelectItems
        sx={{
          ".select_box": {
            padding: "8px",
          },
        }}
      >
        <Box className="select_box">
          {countriesData.map((country, index) => (
            <CheckBoxesContainer
              key={index}
              onClick={() => {
                setSelectedCountry({
                  name: country.name,
                  image: country.image,
                  CountryCode: country.CountryCode,
                });
                onClose();
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  color: "#fff",
                  fontSize: "14px",
                  fontWeight: "bold",
                  img: {
                    width: "30px",
                    maxHeight: "30px",
                    borderRadius: "50%",
                  },
                }}
              >
                <img src={country.image} alt={country.name} />
                {country.name}
              </Box>
            </CheckBoxesContainer>
          ))}
        </Box>
      </SelectItems>
    </ClickAwayListener>
  </Box>
);

//Parent component
const Deposit = () => {
  const router = useRouter();
  //local state
  const [selectedCountry, setSelectedCountry] = useState<{
    name: string;
    image: string;
    CountryCode: string;
  } | null>(countriesData[0]);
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
  const [phone, setPhone] = useState("+254712345789");
  const [amount, setAmount] = useState("");

  //handleCopy
  const handleCopy = () => {
    if (phone.trim() !== "") {
      navigator.clipboard.writeText(phone);
      toast.success("Phone number copied to clipboard");
    }
  };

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
            <label>Phone Number</label>
            <InputField sx={{ mb: "20px" }}>
              <input
                placeholder={selectedCountry?.CountryCode || ""}
                type="phone"
                value={phone}
                //disable editing
                disabled
              />
              <IconButton>
                <ContentCopyIcon onClick={handleCopy} />
              </IconButton>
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
                <TimerBox>
                  <AccessTimeIcon />
                  <span>00:00</span>
                </TimerBox>
              </FlexRowItems>
              <label style={{ marginTop: "30px" }}>Buyer pays in 15 Min</label>
            </FlexColumnItems>
          </Box>

          <ConfirmBtn
            onClick={() => handleConfirmOrder()}
            disabled={
              phone.trim() === "" || amount.trim() === "" || Number(amount) <= 0
            }
          >
            Proceed
          </ConfirmBtn>
          <CancelBtn onClick={() => router.back()}>Cancel</CancelBtn>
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

export default withAuth(Deposit);

// Styled container
export const DepositWithdrawContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",

  ".Sub_box": {
    display: "flex",
    flexDirection: "column",
    background: "#18181C",
    width: "100%",
    padding: "20px",
    margin: "20px auto",
    borderRadius: "10px",
    position: "relative",
    h1: {
      position: "absolute",
      bottom: "calc(100% + 5px)",
      left: "0",
      color: "#FFFFFF",
      fontFamily: "DM Sans",
      fontSize: "18px",
      fontWeight: "400",
    },
    label: {
      fontSize: "12px",
      // textAlign: "center",
      fontWeight: "400",
      color: "#575B66",
    },
  },
}));

export const InputField = styled(Box)({
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  background: "#1E1E24",
  width: "100%",
  height: "45px",
  marginTop: "10px",
  borderRadius: "5px",
  gap: "10px",
  input: {
    outline: "none",
    border: "none",
    height: "100%",
    width: "100%",
    background: "transparent",
    padding: "0 10px",
    color: "#fff",
    "::placeholder": { color: "#575B66" },
  },
  //on focus in the input
  ":focus-within": {
    border: "1px solid #D6FC3E",
  },
  svg: {
    color: "#575B66",
    width: "20px",
    marginRight: "5px",
  },
});

export const TimerBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  gap: "5px",
  borderRadius: "25px",
  background: "#1C1C21",
  padding: "10px",
  color: "#575B66",
  svg: {
    color: "#575B66",
    width: "22px",
    height: "22px",
  },
}));

export const ConfirmBtn = styled(BlueButton)({
  fontSize: "14px",

  ":disabled": {
    background: "#575B66",
    color: "#18181C",
  },
});

export const CancelBtn = styled(BlueButton)({
  fontSize: "14px",
  background: "transparent",
  color: "#575B66",
  marginTop: "20px",
  ":hover": {
    background: "transparent",
    color: "#575B66",
  },
});
