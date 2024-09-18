import React, { useEffect, useState } from "react";
import DefaultLayout from "@/components/layouts";
import withAuth from "@/wraps/withAuth";
import {
  Box,
  ClickAwayListener,
  IconButton,
  styled,
  Typography,
} from "@mui/material";
import { SelectItems } from "../instant-pay/sellCrypto";
import { CheckBoxesContainer } from "@/styles/instant-styles";
import { BlueButton } from "@/styles/Buttons";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useRouter } from "next/router";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import toast from "react-hot-toast";
import DepositWithdrawConfirmationModal from "@/components/modals/deposit-withdraw";
import { useMutation, useQuery } from "@apollo/client";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";
import { toOneDecimalPlaceWithoutRounding } from "@/utils/common";
import { countriesData, CountryInfo, PaymentCountry } from "@/utils/ip-info";
import { formattedNumber } from "@/utils";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { USER_REQUEST_ON_FIAT_WALLET } from "@/queries/payment";

// Helper component for the selected country display
export const SelectedCountry = ({
  selectedCountry,
  onClick,
}: {
  selectedCountry: PaymentCountry | null;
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
                setSelectedCountry(country);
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
  const [selectedCountry, setSelectedCountry] = useState<PaymentCountry | null>(
    null
  );
  const [selectCountryModal, setSelectCountryModal] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState(false);
  const [countrInfo, setCountryInfo] = useState<CountryInfo | null>(null);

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
  const [amount, setAmount] = useState("100");
  const [countryCode, setCountryCode] = useState("KE");
  const [currentCountry, setCurrentCountry] = useState<PaymentCountry | null>(
    null
  );

  let currencyRate = 0;

  useEffect(() => {
    //get country info
    countrInfo?.country?.code
      ? setCountryCode(countrInfo?.country?.code)
      : "KE";

    const currentC =
      countriesData.find(
        (country) =>
          country.code.toLocaleLowerCase() === countryCode.toLocaleLowerCase()
      ) ||
      countriesData.find(
        (country) =>
          country.code.toLocaleLowerCase() === "KE".toLocaleLowerCase()
      );

    if (currentC) {
      setSelectedCountry(currentC);
    }
    //get current country
  }, [countrInfo, countryCode, setCountryCode]);

  const {
    data: currencyRates,
    loading: isLoadingCurrencyRates,
    error: currencyError,
    refetch: refetchCurrencyRates,
  } = useQuery(CURRENCY_RATES_CONVERTER, {
    variables: {
      input: {
        base_currency: "USD",
        currency: selectedCountry
          ? selectedCountry?.currency?.toLocaleUpperCase()
          : "KES",
        value: "1",
      },
    },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      refetchCurrencyRates();
    }, 1000 * 60 * 60);

    return () => clearInterval(interval);
  }, [refetchCurrencyRates]);

  if (currencyRates && currencyRates.currencyRate) {
    currencyRate = toOneDecimalPlaceWithoutRounding(
      currencyRates.currencyRate.data.value
    );
  }

  //handleCopy
  const handleCopy = () => {
    if (phone.trim() !== "") {
      navigator.clipboard.writeText(phone);
      toast.success("Phone number copied to clipboard");
    }
  };

  const [
    userRequestOnFiatWallet,
    {
      loading: userRequestOnFiatWalletLoading,
      error: userRequestOnFiatWalletError,
    },
  ] = useMutation(USER_REQUEST_ON_FIAT_WALLET);

  //handleConfirmOrder
  const handleConfirmOrder = async () => {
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
      try {
        const response = await userRequestOnFiatWallet({
          variables: {
            data: {
              amount: amount,
              phone: phone,
              requestAction: "deposit",
            },
          },
        });
        console.log("Response: ", response);

        const data = response?.data?.userRequestOnFiatWallet;

        const user = data?.user?.firstName;

        setOrderData({
          advertiserPhoneNumber: data?.phone!,
          orderId: data.invoiceNumber,
          advertiser: user
            ? data.user?.firstName + " " + data.user?.lastName
            : data.user?.phone,
          advertiserIsActive: true,
          orderAmount: `${formattedNumber(
            Number(data.amount) / Number(currencyRate ? currencyRate : 1)
          )}`,
          unitPrice: currencyRate ? currencyRate : 1,
          quantity: `${formattedNumber(
            Number(data.amount) / Number(currencyRate ? currencyRate : 1)
          )}`,
        });
        setConfirmationModal(true);

        console.log("Order Data: ", data);

        router.push({
          pathname: `/wallet/${data.id}`,
        });
        toast.success("Successfully place order  to load your dollar wallet");
      } catch (error) {
        toast.error(
          userRequestOnFiatWalletError?.message ||
            "Error requesting to load wallet"
        );
      }

      //open confirmation modal
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DefaultLayout>
      {!confirmationModal && (
        <DepositWithdrawContainer>
          <Box
            sx={{
              m: "6px",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <ArrowBackIcon
              sx={{
                color: "#D6FC3E",
                cursor: "pointer",
              }}
              onClick={() => router.back()}
            />
            <Typography>Load Wallet</Typography>
          </Box>
          <SelectItems sx={{ ".select_box": { padding: "8px" } }}>
            <SelectedCountry
              selectedCountry={selectedCountry}
              onClick={() => setSelectCountryModal(true)}
            />
          </SelectItems>
          <Box className="Sub_box" sx={{ marginTop: "20px !important" }}>
            <label>Phone Number</label>
            <InputField sx={{ mb: "20px", outlineWidth: "0", border: "none" }}>
              <input
                placeholder={selectedCountry?.CountryCode || ""}
                type="phone"
                value={selectedCountry?.payment?.phone?.number}
                //disable editing
                disabled
              />
              <IconButton>
                <ContentCopyIcon onClick={handleCopy} />
              </IconButton>
            </InputField>

            <div style={{ marginBottom: "20px", outlineWidth: "0" }}>
              <label>Name: </label>
              <label>{selectedCountry?.payment?.phone?.name}</label>
            </div>

            {selectedCountry?.payment?.paybil?.isActive && (
              <>
                <label>Pay Bill</label>
                <InputField
                  sx={{ mb: "20px", outlineWidth: "0", border: "none" }}
                >
                  <input
                    placeholder={selectedCountry?.CountryCode || ""}
                    type="phone"
                    value={selectedCountry?.payment.paybil.accountNumber}
                    //disable editing
                    disabled
                  />
                  <IconButton>
                    <ContentCopyIcon onClick={handleCopy} />
                  </IconButton>
                </InputField>

                <div style={{ marginBottom: "20px", outlineWidth: "0" }}>
                  <label>Name: </label>
                  <label>{selectedCountry?.payment?.phone?.name}</label>
                </div>
              </>
            )}

            <label>
              Amount (
              {selectedCountry
                ? selectedCountry?.currency?.toLocaleUpperCase()
                : "KES"}
              )
            </label>
            <InputField sx={{ outlineWidth: "0" }}>
              <input
                type="number"
                placeholder="Enter Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </InputField>
          </Box>

          <Box className="Sub_box" sx={{ marginTop: "20px !important" }}>
            <FlexColumnItems>
              <FlexRowItems sx={{ justifyContent: "space-between" }}>
                <FlexColumnItems>
                  <label>
                    1 USD = {formattedNumber(Number(currencyRate))}{" "}
                    {selectedCountry
                      ? selectedCountry?.currency?.toLocaleUpperCase()
                      : "KES"}
                  </label>
                  <label>
                    You'll receive:{" "}
                    {formattedNumber(
                      Number(amount) / Number(currencyRate ? currencyRate : 1)
                    )}{" "}
                    USDT
                  </label>
                </FlexColumnItems>
                <TimerBox>
                  <AccessTimeIcon />
                  <span>15:00</span>
                </TimerBox>
              </FlexRowItems>
              <label style={{ marginTop: "20px" }}>
                Your transaction will be processed in 15 Minutes
              </label>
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
          {/* <CancelBtn onClick={() => router.back()}>Cancel</CancelBtn> */}
        </DepositWithdrawContainer>
      )}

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
