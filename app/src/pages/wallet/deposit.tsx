import React, { useState } from "react";
import DefaultLayout from "@/components/layouts";
import withAuth from "@/wraps/withAuth";
import { Box, ClickAwayListener, styled } from "@mui/material";
import { SelectItems } from "../instant-pay/sellCrypto";
import { CheckBoxesContainer } from "@/styles/instant-styles";
import { BlueButton } from "@/styles/Buttons";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const countriesData = [
  { name: "Kenya", image: "/kenya.png", code: "KE", CountryCode: "+254" },
  { name: "Rwanda", image: "/rwanda.png", code: "RW", CountryCode: "+250" },
  { name: "Uganda", image: "/uganda.png", code: "UG", CountryCode: "+256" },
  { name: "Tanzania", image: "/tanzania.png", code: "TZ", CountryCode: "+255" },
];

// Helper component for the selected country display
const SelectedCountry = ({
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
const CountrySelectionModal = ({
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
      height: "100vh",
      padding: "20px 22px 0 22px",
      top: "0",
      left: "50%",
      transform: "translateX(-50%)",
      background: "#131316E5", //rgba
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
  const [selectedCountry, setSelectedCountry] = useState<{
    name: string;
    image: string;
    CountryCode: string;
  } | null>({ name: "Kenya", image: "/kenya.png", CountryCode: "+254" });
  const [selectCountryModal, setSelectCountryModal] = useState(false);

  return (
    <DefaultLayout>
      <DepositContainer>
        <SelectItems sx={{ ".select_box": { padding: "8px" } }}>
          <SelectedCountry
            selectedCountry={selectedCountry}
            onClick={() => setSelectCountryModal(true)}
          />
        </SelectItems>
        <Box className="Sub_box" sx={{ marginTop: "75px !important" }}>
          <label>Phone Number</label>
          <InputField>
            <input placeholder={selectedCountry?.CountryCode || ""} />
          </InputField>
          <label>Amount</label>
          <InputField>
            <input type="number" placeholder="Enter Amount" />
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

        <ConfirmBtn>Proceed</ConfirmBtn>
        <CancelBtn>Cancel</CancelBtn>
      </DepositContainer>
      {selectCountryModal && (
        <CountrySelectionModal
          onClose={() => setSelectCountryModal(false)}
          setSelectedCountry={setSelectedCountry}
        />
      )}
    </DefaultLayout>
  );
};

export default withAuth(Deposit);

// Styled container
const DepositContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",

  ".Sub_box": {
    display: "flex",
    flexDirection: "column",
    // justifyContent: "center",
    // alignItems: "center",
    background: "#18181C",
    width: "100%",
    padding: "20px",
    margin: "20px auto",
    borderRadius: "10px",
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
  background: "#1E1E24",
  width: "100%",
  height: "45px",
  marginTop: "10px",
  borderRadius: "5px",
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
});

const TimerBox = styled(Box)(() => ({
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

const ConfirmBtn = styled(BlueButton)({
  fontSize: "14px",
});

const CancelBtn = styled(BlueButton)({
  fontSize: "14px",
  background: "transparent",
  color: "#575B66",
  marginTop: "20px",
  ":hover": {
    background: "transparent",
    color: "#575B66",
  },
});
