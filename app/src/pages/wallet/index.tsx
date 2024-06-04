import React, { use, useEffect, useState } from "react";
import { Box, Grid, Skeleton, styled, Typography } from "@mui/material";
import Stack from "@mui/material/Stack";
import Deposit from "../../../public/explorer/deposit.svg";
import Withdraw from "../../../public/explorer/widthraw.svg";
import Transfer from "../../../public/explorer/transfer.svg";
import Image, { StaticImageData } from "next/image";
import History from "../../../public/explorer/history.svg";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { CardContainer, ItemsColumn, ItemsRow } from "@/styles/instant-styles";
import { BlackTypo, GreyTypo } from "@/styles/Typos";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { useQuery } from "@apollo/client";
import { ADVERTSIMENTS__QUERY, PAYMENT_METHODS_QUERY } from "@/queries/ip2p";
import { FlexRowItems } from "@/styles/account-styles";
import {
  GET_FIAT_WALLET_QUERY,
  TRANSACTION_QUERY,
} from "../../queries/payment";
import DefaultLayout from "@/components/layouts";
import TransactionsTable from "@/components/wallet/transactions";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import { useRouter } from "next/router";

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
      title: "Withdraw",
      icon: Withdraw,
      link: "/wallet/withdraw",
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
  } = useQuery(TRANSACTION_QUERY, {
    variables: {},
  });

  return (
    <DefaultLayout pageTitle="Dollar App |  Wallet">
      <Box sx={{ background: "#F8F9FA", p: "2%" }}>
        {walletLoading ? (
          <SkeletonLoader numberOfSkeletons={5} variant="largeCard" />
        ) : (
          <CardContainer>
            {wallet && (
              <ItemsRow>
                {wallet?.fiatWallet ? (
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
                    <span className="balance">
                      {hideAmounts ? "*******" : "KES"}
                    </span>
                    <span className="currency">
                      {hideAmounts
                        ? "*****"
                        : wallet.fiatWallet?.balance
                          ? wallet.fiatWallet?.balance
                          : 0.0}
                    </span>
                    <br />
                    <span className="title">{hideAmounts ? "******" : ""}</span>
                  </ItemsColumn>
                ) : null}
                {/* graph */}
                <Image
                  src="/explorer/graph.svg"
                  width={74}
                  height={41}
                  alt=""
                />
              </ItemsRow>
            )}
          </CardContainer>
        )}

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
                <Image src={item.icon} width={32} height={32} alt="" />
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
          {/* Title */}
          <Typography variant="h5" align="left" gutterBottom>
            My Transactions
          </Typography>

          {/* Content */}
          {transactionsLoading ? (
            <SkeletonLoader numberOfSkeletons={5} variant="table" />
          ) : transactionsError ? (
            <SkeletonLoader numberOfSkeletons={5} variant="table" />
          ) : (
            <TransactionsTable transactions={transactions.transactions} />
          )}
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export default Explore;
