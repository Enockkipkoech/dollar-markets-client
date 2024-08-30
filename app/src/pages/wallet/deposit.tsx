import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  FormControl,
  styled,
  Typography,
  useTheme,
} from "@mui/material";
import DefaultLayout from "@/components/layouts";
import InputLabel from "@mui/material/InputLabel";
import { FieldBoxWithAButton, SubPagesWrapper } from "@/styles/common-styles";
import { FlexColumnItems } from "@/styles/account-styles";
import { BlueButton } from "@/styles/Buttons";
import SuccessModal from "@/components/modals/SuccessModal";
import SelectModal from "@/components/modals/SelectModal";
import { useMutation, useQuery } from "@apollo/client";
import {
  LOAD_WALLET_WITH_CARD,
  LOAD_WALLET_WITH_MPESA,
} from "@/queries/payment";
import toast from "react-hot-toast";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { useAuth } from "@/context/AuthProvider";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter } from "next/navigation";
import withAuth from "@/wraps/withAuth";
import { usePriceContext } from "@/context/PriceContext";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";
import { CountryInfo } from "@/utils/ip-info";

export const numberWithCommas = (x: string) => {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

function toOneDecimalPlaceWithoutRounding(number) {
  let numStr = number.toString();
  let decimalIndex = numStr.indexOf(".");
  if (decimalIndex === -1) {
    return number;
  }
  let truncatedStr = numStr.slice(0, decimalIndex + 2);
  return Number(truncatedStr);
}

const LoadWallet = () => {
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
  const [isSelectModalOpen, setIsSelectModalOpen] = useState(false);
  const theme = useTheme();

  const router = useRouter();
  const { user } = useAuth();
  const [countrInfo, setCountryInfo] = useState<CountryInfo | null>(null);

  const [
    loadWithMpesa,
    {
      data: loadWithMpesaData,
      loading: loadWithMpesaLoading,
      error: loadWithMpesaError,
    },
  ] = useMutation(LOAD_WALLET_WITH_MPESA);

  const loadWithMpesaHandler = async () => {
    try {
      const response = await loadWithMpesa({
        variables: {
          data: {
            amount: depositAmount,
            phone: phone,
          },
        },
      });

      toast.success(response?.data?.loadFiatWalletWithMpesa.msg);
      router.back();
    } catch (error) {
      let notify = () => toast.error("Error loading to your wallet. Try again");
      notify();
    }
  };

  const [
    loadWithCard,
    {
      data: loadWithCardData,
      loading: loadingWithCardLoading,
      error: loadWithCardError,
    },
  ] = useMutation(LOAD_WALLET_WITH_CARD);

  const loadWithCardHandler = async () => {
    try {
      const response = await loadWithCard({
        variables: {
          data: {
            amount: depositAmount,
          },
        },
      });

      toast.success(response?.data?.loadFiatWalletWithCard.msg);

      if (response?.data?.loadFiatWalletWithCard.token) {
        router.push(response?.data?.loadFiatWalletWithCard.token);
      }
    } catch (error) {
      toast.error("Error loading to your wallet. Try again");
    }
  };

  const toggleSuccessModal = () => {
    setIsSuccessModalOpen((prev) => !prev);
  };

  const toggleSelectModal = () => {
    setIsSelectModalOpen((prev) => !prev);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let input = e.target.value.replace(/[^\d.]/g, "");
    const parts = input.split(".");
    if (parts.length > 2) {
      input = parts[0] + "." + parts[1];
    }

    setDepositAmount(numberWithCommas(input));
  };

  const handlePaymentChange = (paymentMethod: any) => {
    setSelectedPaymentMethod(paymentMethod);
    setIsSelectModalOpen(false);
  };

  const validateInputs = () => {
    let valid = true;

    if (!depositAmount || parseFloat(depositAmount.replace(/,/g, "")) <= 0) {
      toast.error("Amount must be more than 0");
      valid = false;
    }

    if (selectedPaymentMethod === "mpesa" && !phone) {
      toast.error("Phone number is required for M-Pesa");
      valid = false;
    }

    return valid;
  };

  const handleDeposit = () => {
    if (validateInputs()) {
      if (selectedPaymentMethod === "mpesa") {
        loadWithMpesaHandler();
      } else if (selectedPaymentMethod === "card") {
        loadWithCardHandler();
      }
    }
  };

  const resetForm = () => {
    setDepositAmount("");
    setSelectedPaymentMethod("");
    setIsSelectModalOpen(false);
  };

  useEffect(() => {
    if (user) {
      setPhone(user?.phone);
    }
  }, [user]);

  const {
    data: currencyRates,
    loading: isLoadingCurrencyRates,
    error: currencyError,
    refetch: refetchCurrencyRates,
  } = useQuery(CURRENCY_RATES_CONVERTER, {
    variables: {
      input: {
        base_currency: "USD",
        currency: countrInfo?.info
          ? countrInfo?.country?.code?.toLocaleUpperCase()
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

  let currencyRate = 0;

  if (currencyRates && currencyRates.currencyRate) {
    currencyRate = toOneDecimalPlaceWithoutRounding(
      currencyRates.currencyRate.data.value
    );
  }

  const rawAmount = parseFloat(depositAmount.replace(/,/g, "")) / currencyRate;

  const convertedAmount = isNaN(rawAmount) ? 0 : rawAmount;
  
  const formattedAmount = convertedAmount.toFixed(2);


  return (
    <DefaultLayout>
      <Box>
        <ArrowBackIcon
          sx={{
            color: theme.palette.secondary.main,
            marginRight: "90%",
            cursor: "pointer",
          }}
          onClick={() => router.push("/wallet")}
        />
      </Box>
      <AuthRequireWrapper>
        <SubPagesWrapper style={{ height: "75vh" }}>
          <h2
            style={{
              color: "#fff",
              marginTop: "30px",
              fontFamily: "DM Sans",
              fontWeight: "500",
              fontSize: "14px",
            }}
          >
            Load Dollars
          </h2>
          {/* <img
            src="/right.svg"
            alt="topup"
            width="14px"
            height="14px"
            style={{
              color: "transparent",
              marginRight: "90%",
              marginTop: "-4%",
              cursor: "pointer",
            }}
            onClick={() => router.push("/wallet")}
          /> */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "10px",
              height: "calc(100vh - 470px)",
              "*": {
                color: "#415156",
                fontFamily: "DM Sans",
              },
              input: {
                border: "none",
                width: "100%",
                textAlign: "center",
                background: "inherit",
                outline: "none",
                fontSize: "22px",
                fontWeight: "700",
                color: "#fff",
                "::placeholder": {
                  color: "#d3d3d3",
                  opacity: 1,
                },
                ":-ms-input-placeholder": {
                  color: "#d3d3d3",
                },
                "::-ms-input-placeholder": {
                  color: "#d3d3d3",
                },
              },
              label: {
                fontSize: "10px",
                fontWeight: "400",
              },
            }}
          >
            <input
              type="text"
              placeholder="0"
              value={numberWithCommas(depositAmount)}
              onChange={handleInputChange}
            />
            <label>Amount(KSH)</label>
          </Box>

          <FormControl
            style={{
              width: "100%",
              padding: "18px 10px 18px 10px",
              justifyContent: "space-between",
              display: "flex",
              alignItems: "center",
              border: "1px solid #d3d3d3b5",
              marginBottom: "0px",
              boxShadow: "0px 2px 4px 0px #00000013",
              borderRadius: "5px",
            }}
            onClick={toggleSelectModal}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <InputLabel
                style={{
                  marginTop: "0px",
                  fontFamily: "Montserrat",
                  fontSize: "16px",
                  fontWeight: "400",
                  color: "#fff",
                }}
              >
                {selectedPaymentMethod === ""
                  ? "Payment Method"
                  : selectedPaymentMethod === "mpesa"
                  ? "Pay with M-Pesa"
                  : "Pay with Card"}
              </InputLabel>
            </Box>
            <Box sx={{ display: "flex", marginLeft: "90%" }}>
              <img src="/arrow.svg" alt="mpesa" width="15px" height="15px" />
            </Box>
          </FormControl>

          {isSelectModalOpen && (
            <SelectModal
              onClose={() => setIsSelectModalOpen(false)}
              handlePaymentChange={handlePaymentChange}
            />
          )}

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              mt: "30px",
            }}
          >
            {selectedPaymentMethod === "mpesa" && (
              <>
                <FieldBoxWithAButton>
                  <FlexColumnItems sx={{ gap: "5px" }}>
                    <h1>Phone Number</h1>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                      }}
                      placeholder="073323..."
                    />
                  </FlexColumnItems>
                </FieldBoxWithAButton>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    width: "95%",
                    justifyContent: "space-between",
                    marginTop: "8px",
                  }}
                >
                  <h1
                    style={{
                      fontSize: "12px",
                      fontFamily: "Inter",
                      fontWeight: "400",
                      color: "#fff",
                    }}
                  >
                    You&apos;ll receive
                  </h1>
                  <h1
                    style={{
                      fontSize: "12px",
                      fontFamily: "Inter",
                      fontWeight: "400",
                    }}
                  >
                    {`${formattedAmount || 0} Dollars `}
                  </h1>
                </Box>
                <BlueButton
                  sx={{
                    color: "#3e3838",
                    fontWeight: "600",
                  }}
                  onClick={handleDeposit}
                  disabled={loadWithMpesaLoading}
                >
                  {loadWithMpesaLoading ? (
                    <CircularProgress sx={{ color: "#fff" }} />
                  ) : (
                    "Deposit"
                  )}
                </BlueButton>
              </>
            )}
            {selectedPaymentMethod === "card" && (
              <>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    width: "95%",
                    justifyContent: "space-between",
                    marginTop: "8px",
                  }}
                >
                  <h1
                    style={{
                      fontSize: "12px",
                      fontFamily: "Inter",
                      fontWeight: "400",
                      color: "#ffff",
                    }}
                  >
                    You&apos;ll receive
                  </h1>
                  <h1
                    style={{
                      fontSize: "12px",
                      fontFamily: "Inter",
                      fontWeight: "400",
                    }}
                  >
                    {`${formattedAmount || 0} Dollars `}
                  </h1>
                </Box>

                <BlueButton
                  sx={{
                    color: "#3e3838",
                    fontWeight: "600",
                  }}
                  onClick={handleDeposit}
                  disabled={loadingWithCardLoading}
                >
                  {loadingWithCardLoading ? (
                    <CircularProgress sx={{ color: "#fff" }} />
                  ) : (
                    "Deposit"
                  )}
                </BlueButton>
              </>
            )}

            {!selectedPaymentMethod && (
              <>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    width: "95%",
                    mb: "60%",
                    justifyContent: "space-between",
                    gap: "50px",
                    marginTop: "8px",
                  }}
                >
                  <h1
                    style={{
                      fontSize: "12px",
                      fontFamily: "Inter",
                      fontWeight: "400",
                      color: "#fff",
                    }}
                  >
                    You&apos;ll receive
                  </h1>
                  <h1
                    style={{
                      fontSize: "12px",
                      fontFamily: "Inter",
                      fontWeight: "400",
                    }}
                  >
                    {`${formattedAmount || 0} Dollars `}
                  </h1>
                </Box>
              </>
            )}
          </Box>
        </SubPagesWrapper>

        {isSuccessModalOpen && (
          <SuccessModal
            onClose={() => setIsSuccessModalOpen(false)}
            TxId={"48isojdj4tr8"}
            successMessage={
              "Deposit Kes. " +
              numberWithCommas(depositAmount) +
              " to your wallet account success."
            }
          />
        )}
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default withAuth(LoadWallet);

const CopyButton = styled(Button)(() => ({
  textTransform: "none",
  background: "transparent",
  color: "#6C6C6C",
  fontWeight: "300",
  fontFamily: "Inter",
  border: "none",
  borderRadius: "0px",
  borderLeft: "0.5px solid #DCD9CE",
  height: "24px",

  ":hover": {
    background: "transparent",
  },

  svg: {
    marginLeft: "10px",
    width: "15px",
    height: "16px",
    color: "#C9C9C9",
  },
}));

const ListHeader = styled(Box)(() => ({
  fontSize: "16px",
  fontFamily: "Inter",
  fontWeight: "500",
  marginTop: "20px",
  marginBottom: "10px",
  gap: "30px",
}));
