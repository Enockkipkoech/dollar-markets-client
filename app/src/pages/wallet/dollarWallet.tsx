import React, { useCallback, useEffect, useState } from "react";
import { Box, Grid, Typography, useTheme } from "@mui/material";
import Send from "../../../public/explorer/send.svg";
import Deposit from "../../../public/explorer/deposit.svg";
import Image, { StaticImageData } from "next/image";
import History from "../../../public/explorer/history.svg";
import WithDraw from "../../../public/explorer/withdraw.svg";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { CardContainer, ItemsColumn, ItemsRow } from "@/styles/instant-styles";
import { useMutation, useQuery } from "@apollo/client";

import {
  GET_FIAT_WALLET_QUERY,
  FIAT_TRANSACTION_QUERY,
  FIAT_WALLET_SEND_MONEY,
} from "../../queries/payment";
import TransactionsTable from "@/components/wallet/transactions"; //the transactions table component
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import { useRouter } from "next/router";
import { useAuth } from "@/context/AuthProvider";
import { formattedNumber } from "@/utils";
import { CURRENCY_RATES_CONVERTER } from "@/queries/rates";
import SendModal from "./sendModal";
import WIthdrawFiatModal from "./withdraw-fiat";
import toast from "react-hot-toast";
import withAuth from "@/wraps/withAuth";
import { usePriceContext } from "@/context/PriceContext";
import DollarsTxns from "./DollarsTxns";

interface ExploreProps {
  title: string;
  icon: StaticImageData;
  link: string;
}

const DollarWallet = () => {
  const { currency: selectedCurrency, convertPrice } = usePriceContext();
  const [hideAmounts, setHideAmounts] = useState(false);
  const router = useRouter();
  const theme = useTheme();

  const { user } = useAuth();
  const handleToggleAmountVisibility = () => {
    setHideAmounts(!hideAmounts);
  };

  const [currencyInputAmount, setCurrencyInputAmount] = useState("1");
  const [activeRateType, setActiveRateType] = useState("dollar");
  const [selectedDollar, setSelectedDollar] = useState("USD");
  const [selectedTransformedCurrencyItem, setSelectedTransformedCurrencyItem] =
    useState("KES");

  const [baseCurrency, setBaseCurrency] = useState(selectedDollar);
  const [currency, setCurrency] = useState(selectedTransformedCurrencyItem);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [number, setNumber] = useState("");
  const [Amount, setAmount] = useState("");
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const [sendMoney, { loading: isSending, error: sendError }] = useMutation(
    FIAT_WALLET_SEND_MONEY
  );

  const handleOpenModal = (title: string) => {
    if (title === "Withdraw") {
      setIsWithdrawModalOpen(true);
    } else {
      setModalTitle(title);
      setIsModalOpen(true);
    }
  };



  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSend = async () => {
    try {
      const response = await sendMoney({
        variables: { data: { phone: number, amount: Amount } },
      });

      console.log("Response: ", response);

      if (response.data.fiatWalletSendMoney.status == "success") {
        toast.success("Successful sent money. Redirecting...");
        //refetch wallet bl & transactions after sending money
        refetchWallet();
        refetchTransactions();

        //reset modal
        setIsModalOpen(false);
      }
    } catch (error) {
      console.log("Error: ", sendError);
      toast.error(
        sendError?.message! || "Error sending money. Please try again."
      );
    }
  };

  const handleWithdraw = () => {
    setIsWithdrawModalOpen(false);
  };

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
      title: "Send",
      icon: Send,
      link: "",
    },
    {
      title: "Deposit",
      icon: WithDraw,
      link: "/wallet/deposit",
    },
    {
      title: "Withdraw",
      icon: Deposit,
      link: "/withraw",
    },
    {
      title: "History",
      icon: History,
      link: "/wallet",
    },
  ];

  const {
    loading: walletLoading,
    error,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(GET_FIAT_WALLET_QUERY, {
    variables: {},
  });

  console.log("Wallet dollar: ", wallet);

  const {
    loading: transactionsLoading,
    error: transactionsError,
    data: transactions,
    refetch: refetchTransactions,
  } = useQuery(FIAT_TRANSACTION_QUERY, { //used to fetch recent transactions.
    variables: {
      take: 100,
      skip: 0,
    },
  });

  // console.log("FiatTranscrions", transactions.fiatTransactions);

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
    let bal = 0;

    if (transactions?.fiatTransactions) {
      transactions?.fiatTransactions.map((transaction) => {
        if (transaction.status === "Completed") {
          bal += transaction.amount;
        } else {
          bal -= transaction.amount;
        }
      });
    }
    const interval = setInterval(() => {
      refetchWallet();
      refetchTransactions();
    }, 1000 * 15);
    return () => clearInterval(interval);
  }, [refetchTransactions, refetchWallet]);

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
                className="balance"
                style={{
                  fontFamily: "DM Sans, Montserrat",
                  fontSize: "1rem",
                  alignItems: "bottom",
                  fontWeight: "400",
                }}
              >
                {selectedCurrency || "USD"}
              </span>
              <span
                className="currency"
                style={{
                  fontWeight: "400",
                  fontSize: "30px",
                  fontFamily: "DM Sans, Montserrat",
                  marginBottom: "7px",
                }}
              >
                {hideAmounts
                  ? "******"
                  : formattedNumber(
                      wallet?.fiatWallet?.balance /
                        currencyRates?.currencyRate?.data?.value!
                    )}
              </span>
            </ItemsRow>
          </ItemsColumn>
          {/* graph */}
          {/* <Image src="/explorer/graph.svg" width={74} height={41} alt="Graph" /> */}
        </ItemsRow>
      </CardContainer>
    );
  };

  return (
    <>
      <Box
        sx={{
          background: theme.palette.background.default,
          fontFamily: "Montserrat",
          mb: "3rem",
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
              onClick={() => {
                if (item.title === "Send") {
                  handleOpenModal(item.title); // Opens the Send modal
                } else if (item.title === "Withdraw") {
                  router.push("/wallet/withdraw"); // Navigates to the Withdraw page
                } else if (
                  item.title === "History" &&
                  user?.userType?.toLocaleLowerCase()
                ) {
                  router.push("/wallet/cashier");
                } else {
                  router.push(item.link); // Navigates to the link for other menu items
                }
              }}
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
                    fontFamily: "DM Sans, Montserrat",
                    fontWeight: "400",
                    fontSize: "12px",
                  }}
                >
                  {item.title === "History" &&
                  user?.userType?.toLocaleLowerCase() === "cashier"
                    ? "Cashier"
                    : item.title}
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
            sx={{
              fontFamily: "DM Sans, Montserrat",
              fontWeight: 600,
              fontSize: "18px",
            }}
          >
            My Transactions
          </Typography>

          <DollarsTxns />

          {/* <TransactionsTable // Transactions table component showing recent transactions using the current currency rate.
            isLoading={transactionsLoading}
            isError={!!transactionsError}
            transactions={transactions?.fiatTransactions || []}
            rate={currencyRates?.currencyRate?.data?.value}
            symbol={selectedCurrency || "USD"}
          /> */}
        </Box>
      </Box>

      <SendModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSend}
        modalTitle={modalTitle}
        number={number}
        setNumber={setNumber}
        Amount={Amount}
        setAmount={setAmount}
        ButtonTitle="Send"
        cancelText="Cancel"
        isLoading={isSending}
      />
    </>
  );
};

export default withAuth(DollarWallet);
