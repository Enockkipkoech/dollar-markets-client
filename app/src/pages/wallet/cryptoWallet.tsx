import React, { useCallback, useEffect, useState } from "react";
import { Box, Grid, Typography, useTheme } from "@mui/material";
import Image, { StaticImageData } from "next/image";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { CardContainer, ItemsColumn, ItemsRow } from "@/styles/instant-styles";
import { useMutation, useQuery } from "@apollo/client";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import { useRouter } from "next/router";
import { formattedNumber } from "@/utils";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";
import { CRYPTO_WALLET, WITHDRAW_CRYPTO } from "@/queries/explore";
import WithdrawModal from "./cryptoSendModal";
import SwapModal from "./swapModal";
import Send from "../../../public/explorer/send.svg";
import Receive from "../../../public/Receiv.svg";
import Buy from "../../../public/explorer/buy.svg";
import Swap from "../../../public/explorer/swap.svg";
import withAuth from "@/wraps/withAuth";
import { usePriceContext } from "@/context/PriceContext";

interface ExploreProps {
  title: string;
  icon: StaticImageData;
  link: string;
  onClick: () => void;
}

const CryptoWallet = () => {
  const { currency: selectedCurrency, convertPrice } = usePriceContext();
  const [hideAmounts, setHideAmounts] = useState(false);
  const [balance, setBalance] = useState(0);
  const [tokens, setTokens] = useState<any>([]);
  const [sortedTokens, setSortedTokens] = useState<any>([]);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [isSwapModalOpen, setIsSwapModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [Address, setAddress] = useState("");
  const [Amount, setAmount] = useState("");
  const [figure, setFigure] = useState("");

  const router = useRouter();
  const theme = useTheme();

  const handleToggleAmountVisibility = () => {
    setHideAmounts(!hideAmounts);
  };

  const [currencyInputAmount, setCurrencyInputAmount] = useState("1");
  const [activeRateType, setActiveRateType] = useState("dollar");
  const [selectedDollar, setSelectedDollar] = useState("USD");
  const [selectedTransformedCurrencyItem, setSelectedTransformedCurrencyItem] =
    useState("USD");

  const [baseCurrency, setBaseCurrency] = useState(selectedDollar);
  const [currency, setCurrency] = useState(selectedTransformedCurrencyItem);

  useEffect(() => {
    if (activeRateType === "dollar") {
      setBaseCurrency(selectedDollar);
      setCurrency(selectedTransformedCurrencyItem);
    } else if (activeRateType === "africa") {
      setBaseCurrency(selectedTransformedCurrencyItem);
      setCurrency(selectedDollar);
    }
  }, [activeRateType, selectedDollar, selectedTransformedCurrencyItem]);

  const Menu: ExploreProps[] = [
    {
      title: "Send",
      icon: Send,
      link: "",
      onClick: () => handleOpenModal("send", "Send Crypto"),
    },
    {
      title: "Receive",
      icon: Receive,
      link: "",
      onClick: () => router.push("/wallet/paymentQR"),
    },
    {
      title: "Swap",
      icon: Swap,
      link: "",
      onClick: () => handleOpenModal("swap", "Swap Crypto"),
    },
    {
      title: "Buy",
      icon: Buy,
      link: "",
      onClick: () => router.push("/instant-pay/ip2p"),
    },
  ];

  const handleSwitchDollarRates = useCallback(() => {
    if (activeRateType === "dollar") {
      setActiveRateType("africa");
      setCurrency(selectedDollar);
      setBaseCurrency(selectedTransformedCurrencyItem);
    } else if (activeRateType === "africa") {
      setBaseCurrency(selectedDollar);
      setCurrency(selectedTransformedCurrencyItem);
      setActiveRateType("dollar");
    }
  }, [activeRateType, selectedDollar, selectedTransformedCurrencyItem]);

  const {
    loading: walletLoading,
    error,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(CRYPTO_WALLET);

  const [sendTokens] = useMutation(WITHDRAW_CRYPTO);

  useEffect(() => {
    let balance = 0;
    if (wallet) {
      setTokens(wallet.myCryptoWallet);
      wallet.myCryptoWallet.map((item: any) => {
        {
          balance += Number(item.amountInUsd);
        }
      });
      setBalance(balance);
    }
  }, [wallet]);

  //get currency rates for Dollars section
  const {
    data: currencyRates,
    loading: isLoadingCurrencyRates,
    error: currencyError,
    refetch: refetchCurrencyRates,
  } = useQuery(CURRENCY_RATES_CONVERTER, {
    variables: {
      input: {
        base_currency: baseCurrency,
        currency: currency,
        value: currencyInputAmount,
      },
    },
  });

  const renderWalletContent = () => {
    if (walletLoading) {
      return <SkeletonLoader numberOfSkeletons={5} variant="largeCard" />;
    }

    return (
      <CardContainer
        sx={{
          background: theme.palette.background.default,
        }}
      >
        <ItemsRow>
          <ItemsColumn sx={{ gap: "0px" }}>
            <ItemsRow sx={{ gap: "10px" }}>
              <span
                className="title"
                style={{
                  fontFamily: "Montserrat",
                  fontSize: "14px",
                  color: "#575B66",
                  fontWeight: "400",
                }}
              >
                Balance
              </span>
              {hideAmounts ? (
                <RemoveRedEyeOutlinedIcon
                  fontSize="small"
                  sx={{ color: "#828282", cursor: "pointer" }}
                  onClick={handleToggleAmountVisibility}
                />
              ) : (
                <VisibilityOffIcon
                  fontSize="small"
                  sx={{ color: "#828282", cursor: "pointer" }}
                  onClick={handleToggleAmountVisibility}
                />
              )}
            </ItemsRow>
            <ItemsRow
              style={{ gap: "4px", paddingTop: "1rem", paddingBottom: "1rem" }}
            >
                <span
                style={{
                  fontFamily: "DM Sans, Montserrat",
                  fontSize: "1rem",
                  alignItems: "bottom",
                  fontWeight: "400",
                }}
              >
                {"USD"}
              </span>
              <span
                className="currency"
                style={{
                  fontWeight: "400",
                  fontSize: "30px",
                  fontFamily: "DM Sans",
                  marginBottom: "7px",
                }}
              >
                {hideAmounts
                  ? "******"
                  : `${formattedNumber(Number(balance))} ${
                      selectedCurrency || "USD"
                    }`}
              </span>
            </ItemsRow>
          </ItemsColumn>
          {/* graph */}
          <Image src="/explorer/graph.svg" width={74} height={41} alt="Graph" />
        </ItemsRow>
      </CardContainer>
    );
  };

  const handleOpenModal = (type: string, title: string) => {
    setModalTitle(title); // Set modal title
    if (type === "send") {
      setIsWithdrawModalOpen(true); // Open WithdrawModal
    } else if (type === "swap") {
      setIsSwapModalOpen(true); // Open SwapModal
      setFigure(""); // Clear amount when opening swap modal
    }
  };

  const handleCloseModal = () => {
    setIsWithdrawModalOpen(false); // Close WithdrawModal
    setIsSwapModalOpen(false); // Close SwapModal
  };

  const handleSend = async (withdrawAsset: string, amountIn: string) => {
    try {
      console.log("Submitting swap with", { withdrawAsset, amountIn });

      const { data } = await sendTokens({
        variables: {
          data: {
            token: withdrawAsset,
            amount: amountIn,
          },
        },
      });

      if (data && data.swapTokens) {
        console.log("Send result:", data.swapTokens);
      } else {
        console.error("No data returned from the send token mutation.");
      }
    } catch (error) {
      console.error("Error send tokens:", error);
    }
    handleCloseModal();
  };

  return (
    <>
      <Box
        sx={{
          background: theme.palette.background.default,
          fontFamily: "Montserrat",
        }}
      >
        {renderWalletContent()}

        <Grid
          container
          spacing={1}
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
          }}
        >
          {Menu.map((item, index) => (
            <Grid
              item
              xs={3}
              key={index}
              sx={{
                display: "flex",
                justifyContent: "center",
              }}
              component="div"
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: theme.palette.cardBg.main,
                  height: "80px",
                  borderRadius: "5px",
                  boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)", // Adjust the box shadow
                  width: "100%",
                  margin: "auto",
                  gap: "5px",
                  cursor: "pointer",
                }}
                onClick={item.onClick}
              >
                <Image
                  src={item.icon}
                  width={32}
                  height={32}
                  alt={item.title}
                />
                <Box
                  sx={{
                    color: "#6C757D",
                    fontFamily: "DM Sans",
                    fontSize: "12px",
                  }}
                >
                  {item.title}
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Box
          sx={{
            marginTop: "40px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            width: "100%",
          }}
        >
          <Typography
          
          >Assets</Typography>
          {tokens.map((item, index) => {
            return (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  background: theme.palette.cardBg.main,
                  padding: "13px",
                  borderRadius: "10px",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <Image
                      src={`/currency/${item.symbol}.svg`}
                      width={45}
                      height={44}
                      alt="Graph"
                    />
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "DM Sans",
                          fontSize: "14px",
                          color: "#FFFFFF",
                          fontWeight: "400",
                        }}
                      >
                        {item.symbol}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: "DM Sans",
                          fontSize: "10px",
                          color: "#575B66",
                          fontWeight: "400",
                        }}
                      >
                        {formattedNumber(convertPrice(item.info.price))}&nbsp;{" "}
                        {item.info.percent_change_24h > 0 ? (
                          <span
                            style={{
                              fontFamily: "DM Sans",
                              fontSize: "10px",
                              color: "#40BF6A",
                              fontWeight: "400",
                            }}
                          >
                            &nbsp;(
                            {formattedNumber(item.info.percent_change_24h)}%)
                          </span>
                        ) : (
                          <span
                            style={{
                              fontFamily: "DM Sans",
                              fontSize: "10px",
                              color: "#FC424A",
                              fontWeight: "400",
                            }}
                          >
                            &nbsp;(
                            {formattedNumber(item.info.percent_change_24h)}%)
                          </span>
                        )}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                {/* Requested to be removed since we cant track the trend for price graph */}

                {/* {item.info.percent_change_24h > 0 ? (
                  <Image
                    src="/graph.svg"
                    width={84}
                    height={35}
                    alt="Up Trend Graph"
                  />
                ) : (
                  <Image
                    src="/downtrend.svg"
                    width={84}
                    height={35}
                    alt="Down Trend Graph"
                  />
                )} */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    alignItems: "right",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "DM Sans",
                      fontSize: "16px",
                      color: "#ffff",
                      fontWeight: "400",
                      textAlign: "right",
                    }}
                  >
                    {formattedNumber(item.balance)} {selectedCurrency || "USD"}
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "DM Sans",
                      fontSize: "12px",
                      color: "#575B66",
                      fontWeight: "400",
                      textAlign: "right",
                    }}
                  >
                    {formattedNumber(item.amountInUsd)}{" "}
                    {selectedCurrency || "USD"}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
      {isWithdrawModalOpen && (
        <WithdrawModal
          isOpen={isWithdrawModalOpen}
          onClose={handleCloseModal}
          onSubmit={handleSend}
          modalTitle={modalTitle}
          Address={Address}
          setAddress={setAddress}
          Amount={Amount}
          setAmount={setAmount}
          ButtonTitle="Send"
          AddressLabel="Withdrawal Address"
          cancelText="Cancel"
          selectAssetTitle="Select Asset"
          assetOptions={[
            { value: "USDT", label: "USDT" },
            { value: "USDC", label: "USDC" },
            { value: "BNB", label: "BNB" },
          ]}
        />
      )}
      {isSwapModalOpen && (
        <SwapModal
          isOpen={isSwapModalOpen}
          onClose={handleCloseModal}
          onSubmit={handleSend}
          Amount={figure}
          setAmount={setFigure}
          modalTitle={modalTitle}
          ButtonTitle="Swap"
          cancelText="Cancel"
          selectAssetTitle="Select Asset"
          assetOptions={[
            { value: "USDT", label: "USDT" },
            { value: "USDC", label: "USDC" },
            { value: "BNB", label: "BNB" },
            { value: "BTC", label: "BTC" },
            { value: "ETH", label: "ETH" },
          ]}
        />
      )}
    </>
  );
};

export default withAuth(CryptoWallet);
