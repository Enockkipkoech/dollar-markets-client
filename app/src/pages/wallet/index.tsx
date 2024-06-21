import React, { useCallback, useEffect, useState } from "react";
import { Box, Grid, Typography, useTheme } from "@mui/material";
import Deposit from "../../../public/explorer/deposit.svg";
import Transfer from "../../../public/explorer/transfer.svg";
import Image, { StaticImageData } from "next/image";
import History from "../../../public/explorer/history.svg";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { CardContainer, ItemsColumn, ItemsRow } from "@/styles/instant-styles";
import { useQuery } from "@apollo/client";
import {
  GET_FIAT_WALLET_QUERY,
  FIAT_TRANSACTION_QUERY,
  WALLET_BALANCE,
} from "../../queries/payment";
import DefaultLayout from "@/components/layouts";
import TransactionsTable from "@/components/wallet/transactions";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import { useRouter } from "next/router";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { useAuth } from "@/context/AuthProvider";
import { formattedNumber } from "@/utils";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";

interface ExploreProps {
  title: string;
  icon: StaticImageData;
  link: string;
}

const Explore = () => {
  const theme = useTheme();

  const [hideAmounts, setHideAmounts] = useState(false);
  const router = useRouter();

  const { user } = useAuth();
  const handleToggleAmountVisibility = () => {
    setHideAmounts(!hideAmounts);
  };

  const [currencyInputAmount, setCurrencyInputAmount] = useState("1");
  const [cryptoInputAmount, setCryptoInputAmount] = useState("1");
  const [activeRateType, setActiveRateType] = useState("dollar");
  const [selectedDollar, setSelectedDollar] = useState("USD");
  const [selectedTransformedCurrencyItem, setSelectedTransformedCurrencyItem] =
    useState("KES");

  const [baseCurrency, setBaseCurrency] = useState(selectedDollar);
  const [currency, setCurrency] = useState(selectedTransformedCurrencyItem);

  //useEffect to update dollar section states onselect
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
      title: "Deposit",
      icon: Deposit,
      link: "/wallet/deposit",
    },
    {
      title: "Transfer",
      icon: Transfer,
      link: "/wallet/transfer",
    },
    {
      title: "History",
      icon: History,
      link: "/wallet",
    },
  ];

  //switch rates function, using a callback to avoid infinite loop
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
  } = useQuery(GET_FIAT_WALLET_QUERY, {
    variables: {},
  });

  const {
    error: walletBalanceError,
    data: walletBalance,
    refetch: refetchWalletBalance,
  } = useQuery(WALLET_BALANCE);

  const {
    loading: transactionsLoading,
    error: transactionsError,
    data: transactions,
    refetch: refetchTransactions,
  } = useQuery(FIAT_TRANSACTION_QUERY, {
    variables: {
      take: 10,
      skip: 0,
    },
  });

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

  useEffect(() => {
    const interval = setInterval(() => {
      refetchWallet();
      refetchTransactions();
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, [refetchTransactions, refetchWallet]);

  const renderWalletContent = () => {
    if (walletLoading) {
      return <SkeletonLoader numberOfSkeletons={5} variant="largeCard" />;
    }

    return (
      <CardContainer>
        <ItemsRow>
          <ItemsColumn>
            <ItemsRow sx={{ gap: "10px" }}>
              <span
                className="title"
                style={{
                  fontFamily: "Montserrat",
                }}
              >
                Total Balance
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
              style={{ gap: "18px", paddingTop: "1rem", paddingBottom: "1rem" }}
            >
              <span
                className="balance"
                style={{
                  fontFamily: "Montserrat",
                }}
              >
                {hideAmounts ? "***" : wallet?.fiatWallet?.fiat.symbol || "KES"}
              </span>
              <span
                className="currency"
                style={{
                  fontWeight: "bold",
                  fontSize: "18px",
                  fontFamily: "Montserrat",
                }}
              >
                {hideAmounts
                  ? "********"
                  : formattedNumber(walletBalance?.fiatWallet?.balance)}
              </span>
            </ItemsRow>
          </ItemsColumn>
          {/* graph */}
          <Image src="/explorer/graph.svg" width={74} height={41} alt="Graph" />
        </ItemsRow>
      </CardContainer>
    );
  };

  return (
    <DefaultLayout pageTitle="Dollar App | Wallet">
      <AuthRequireWrapper>
        <Box sx={{ p: "2%", fontFamily: "Montserrat" }}>
          {renderWalletContent()}

          <Grid
            container
            spacing={2}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "20px",
            }}
          >
            {Menu.map((item, index) => (
              <Grid
                item
                xs={3}
                key={index}
                sx={{
                  display: "flex",
                  // justifyContent: "center",
                }}
                onClick={() => router.push(item.link)}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: theme.palette.background.default,
                    height: "72px",
                    borderRadius: "5px",
                    boxShadow: `0px 1px 5px ${theme.palette.secondary.main}`, // Adjust the box shadow
                    width: "95%",
                    margin: "auto",
                    gap: "5px",
                    cursor: "pointer",
                  }}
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
                      fontFamily: "Montserrat",
                      fontWeight: "400",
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
              display: "flex",
              gap: "5px",
              mt: "7%",
              flexDirection: "column",
            }}
          >
            <Typography
              variant="h5"
              align="left"
              gutterBottom
              sx={{ fontFamily: "Montserrat" }}
            >
              My Transactions
            </Typography>

            <TransactionsTable
              isLoading={transactionsLoading}
              isError={!!transactionsError}
              transactions={transactions?.fiatTransactions || []}
            />
          </Box>
        </Box>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default Explore;
