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
import { SelectItems } from "../../instant-pay/sellCrypto";
import {
  CheckBoxesContainer,
  OrderCreatedContainer,
  ToChatBtn,
} from "@/styles/instant-styles";
import CircleIcon from "@mui/icons-material/Circle";
import { BlueButton } from "@/styles/Buttons";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { useRouter } from "next/router";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import toast from "react-hot-toast";
import DepositWithdrawConfirmationModal, {
  CopyIcon,
} from "@/components/modals/deposit-withdraw";
import { useMutation, useQuery } from "@apollo/client";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";
import { toOneDecimalPlaceWithoutRounding } from "@/utils/common";
import { countriesData, CountryInfo, PaymentCountry } from "@/utils/ip-info";
import { formattedNumber } from "@/utils";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {
  GET_FIAT_TRANSACTION,
  USER_REQUEST_ON_FIAT_WALLET,
} from "@/queries/payment";
import Link from "next/link";
import OrderCompletedModal from "@/components/modals/orderCompletedModal";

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

//Parent component
const Confirm = () => {
  //local state
  const [selectedCountry, setSelectedCountry] = useState<PaymentCountry | null>(
    null
  );
  const [selectCountryModal, setSelectCountryModal] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState(false);
  const [countrInfo, setCountryInfo] = useState<CountryInfo | null>(null);

  const [countryCode, setCountryCode] = useState("KE");

  const router = useRouter();

  const transactionId = router.query.transactionId as string;

  const orderData = router.query.orderData as any;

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
    data: transaction,
    loading: isLoadingtransaction,
    error: transactionError,
    refetch: refetchTransaction,
  } = useQuery(GET_FIAT_TRANSACTION, {
    variables: {
      data: {
        id: transactionId,
      },
    },
  });

  console.log(transaction);

  const {
    data: currencyRates,
    loading: isLoadingCurrencyRates,
    error: currencyError,
    refetch: refetchCurrencyRates,
  } = useQuery(CURRENCY_RATES_CONVERTER, {
    variables: {
      input: {
        base_currency: "USD",
        currency: transaction?.getFiatTransaction?.fiat?.symbol
          ? transaction?.getFiatTransaction?.fiat?.symbol?.toLocaleUpperCase()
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

  const [
    userRequestOnFiatWallet,
    {
      loading: userRequestOnFiatWalletLoading,
      error: userRequestOnFiatWalletError,
    },
  ] = useMutation(USER_REQUEST_ON_FIAT_WALLET);

  //
  const handleCopy = (text: string) => {
    if (text) {
      navigator.clipboard.writeText(text);
      toast("Copied");
    }
  };
  return (
    <DefaultLayout>
      {!confirmationModal && (
        <DepositWithdrawContainer>
          <Box
            sx={{
              mb: "10px",
              mt: "10px",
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
            <Typography>Confirm Load</Typography>
          </Box>
          <OrderCreatedContainer>
            <FlexRowItems className="ad-poster-name">
              <h1>{`${transaction?.getFiatTransaction?.user?.firstName} ${transaction?.getFiatTransaction?.user?.lastName}`}</h1>
              <h6>{transaction?.getFiatTransaction?.status}</h6>
              {transaction?.getFiatTransaction?.status === "Pending" && (
                <CircleIcon
                  sx={{
                    fontSize: "8px",
                    color: "#2BEF83",
                    ml: "-6px",
                    mt: "1px",
                  }}
                />
              )}
            </FlexRowItems>

            <FlexRowItems sx={{ justifyContent: "space-between", mt: "20px" }}>
              <div id="" />
              <Link
                href={`https://api.whatsapp.com/send?phone=${transaction?.getFiatTransaction?.user?.phone.replace(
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
                {/* <span className="desc">The buyer pays in 15 min</span> */}
              </FlexColumnItems>
              <FlexColumnItems>
                <span className="payWithin">Time</span>
                <span className="timeLeft">{formatTime()}</span>
              </FlexColumnItems>
            </FlexRowItems>

            <OrderDetailRow
              label="Order ID"
              value={transaction?.getFiatTransaction?.invoiceNumber}
              onCopy={() =>
                handleCopy(transaction?.getFiatTransaction?.invoiceNumber)
              }
            />
            <OrderDetailRow
              label="Unit Price"
              value={`${transaction?.getFiatTransaction?.fiat?.symbol} ${currencyRate}`}
            />
            <OrderDetailRow
              label="Amount"
              value={` USD ${formattedNumber(
                Number(transaction?.getFiatTransaction.amount) /
                  Number(currencyRate)
              )}`}
            />
            <OrderDetailRow label="Payment Method" value="Mobile Money" />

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
                  setIsOrderCompletedModalOpen(true);
                }}
              >
                Funds received?, Confirm
              </BlueButton>
            </Box>
          </OrderCreatedContainer>
        </DepositWithdrawContainer>
      )}
    </DefaultLayout>
  );
};

export default withAuth(Confirm);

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
