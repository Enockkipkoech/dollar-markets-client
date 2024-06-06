import React, { useEffect, useState } from "react";
import { Box, Grid, Typography, Button, tabClasses } from "@mui/material";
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
} from "../../queries/payment";
import DefaultLayout from "@/components/layouts";
import TransactionsTable from "@/components/wallet/transactions";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";


interface ExploreProps {
  title: string;
  icon: StaticImageData;
  link: string;
}

const Explore = () => {
  const [hideAmounts, setHideAmounts] = useState(false);
  const router = useRouter();

  const handleToggleAmountVisibility = () => {
    setHideAmounts(!hideAmounts);
  };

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

  const {
    loading: walletLoading,
    error,
    data: wallet,
  } = useQuery(GET_FIAT_WALLET_QUERY, {
    variables: {},
  });

  const {
    loading: transactionsLoading,
    error: transactionsError,
    data: transactions,
  } = useQuery(FIAT_TRANSACTION_QUERY, {
    variables: {
      take: 10,
      skip: 0,
    },
  });

  // useEffect(() => {
  //   if (error) {
  //     toast.error("An error occurred while fetching wallet data");
  //   }
  // }, [transactions]);

  console.log("Wallet: ", wallet);

  const renderWalletContent = () => {
    if (walletLoading) {
      return <SkeletonLoader numberOfSkeletons={5} variant="largeCard" />;
    }

    if (!wallet || !wallet.fiatWallet) {
      return (
        <Box textAlign="center" sx={{ py: 4 }}>
          <Typography variant="h6" gutterBottom>
            No wallet data available.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => router.push("/wallet/deposit")}
          >
            Add Funds
          </Button>
        </Box>
      );
    }

    return (
      <CardContainer>
        <ItemsRow>
          <ItemsColumn>
            <ItemsRow sx={{ gap: "10px" }}>
              <span className="title">Total Balance</span>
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
              <span className="balance">
                {hideAmounts
                  ? "*******"
                  : wallet.fiatWallet?.fiat.symbol || "KES"}
              </span>
              <span
                className="currency"
                style={{ fontWeight: "bold", fontSize: "18px" }}
              >
                {hideAmounts
                  ? "*****"
                  : wallet.fiatWallet?.balance
                  ? wallet.fiatWallet?.balance
                  : 0.0}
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
      <Box sx={{ background: "#F8F9FA", p: "2%" }}>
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
                justifyContent: "center",
              }}
              onClick={() => router.push(item.link)}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#FFFFFF",
                  height: "72px",
                  borderRadius: "5px",
                  boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)", // Adjust the box shadow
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
                    fontFamily: "Roboto",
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
          <Typography variant="h5" align="left" gutterBottom>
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
