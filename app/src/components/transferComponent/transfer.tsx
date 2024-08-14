import { Box, Grid, Typography, useTheme } from "@mui/material";
import Image, { StaticImageData } from "next/image";
import React, { useEffect, useState } from "react";
import Send from "../../../public/explorer/send.svg";
import cd from "../../../public/explorer/cd.svg";
import ld from "../../../public/explorer/ld.svg";
import pd from "../../../public/explorer/pd.svg";
import Deposit from "../../../public/explorer/deposit.svg";
import Claim from "../../../public/explorer/claim.svg";
import PushModal from "../modals/PushModal";
import DefaultLayout from "../layouts";
import PushPaymentQR from "../modals/PushPaymentQR";
import { useMutation, useQuery } from "@apollo/client";
import { PAY_PUSH_MUTATION } from "@/queries/pushpay";
import toast from "react-hot-toast";
import { CRYPTO_WALLET } from "@/queries/explore";
import { useRouter } from "next/navigation";
import { FIAT_TRANSACTION_QUERY } from "@/queries/payment";
import TransactionsTable from "../wallet/transactions";

interface ExploreProps {
  title: string;
  icon: StaticImageData;
  link: string;
}

interface Transaction {
  id: number;
  type: string;
  amount: number;
  status: string;
}

const Transfer = () => {
  const [isPushModalOpen, setIsPushModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [tokens, setTokens] = useState<any>([]);
  const router = useRouter();
  const [response, setResponse] = useState<{
    email?: string;
    link: string;
    message: string;
    token?: string;
  }>({
    email: "",
    link: "",
    message: "",
    token: "",
  });

  const theme = useTheme();

  const handleOpenModal = (title: string) => {
    if (title === "Push") {
      setModalTitle("Details");
      setIsPushModalOpen(true);
    }  
  };
  // use hooks
  const [payPush, { loading: pushLoading, error: pushError }] =
    useMutation(PAY_PUSH_MUTATION);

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

  const Menu: ExploreProps[] = [
    {
      title: "Push",
      icon: Send,
      link: "/transfer/push",
    },
    {
      title: "Pull",
      icon: Deposit,
      link: "/transfer/pull-request",
    },
    {
      title: "Claim",
      icon: Claim,
      link: "/transfer/claim",
    },
  ];

  return (
    <>
      <DefaultLayout pageTitle="Transfer" noPadding>
        <Box
          sx={{
            background: theme.palette.background.default,
            p: "2%",
            fontFamily: "Montserrat",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            height: "100dvh",
            transition: "filter 0.3s ease",
            filter: isPushModalOpen || isQRModalOpen ? "blur(3px)" : "none",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              paddingTop: "4rem",
              paddingLeft: "4px",
            }}
          >
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 700,
                fontSize: "28px",
                lineHeight: "36.46px",
              }}
            >
              Transfer Money,
              <br /> <span style={{ color: "#D6FC3E" }}>
                Anywhere
              </span> Anytime{" "}
            </Typography>
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 400,
                fontSize: "14px",
              }}
            >
              "Top up, send, receive, and withdraw money across borders
              seamlessly with just a click!"
            </Typography>
          </Box>
          <Grid
            container
            spacing={2}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "1rem",
            }}
          >
            {Menu.map((item, index) => (
              <Grid
                item
                xs={5}
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "18px",
                }}
                onClick={() => {
                  router.push(item.link);
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: theme.palette.cardBg.main,
                    height: "107px",
                    borderRadius: "10px",
                    boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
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
                    {item.title}
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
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
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr 1fr",
                gap: "0.5rem",
                padding: "1rem",
                borderRadius: "10px",
                boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)",
              }}
            >
              <Typography
                sx={{
                  fontFamily: "DM Sans, Montserrat",
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#6C757D",
                }}
              >
                ID
              </Typography>
              <Typography
                sx={{
                  fontFamily: "DM Sans, Montserrat",
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#6C757D",
                }}
              >
                Type
              </Typography>
              <Typography
                sx={{
                  fontFamily: "DM Sans, Montserrat",
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#6C757D",
                }}
              >
                Amount (USD)
              </Typography>
              <Typography
                sx={{
                  fontFamily: "DM Sans, Montserrat",
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#6C757D",
                }}
              >
                Status
              </Typography>
            </Box>
            <TransactionsTable
              isLoading={transactionsLoading}
              isError={!!transactionsError}
              transactions={transactions?.fiatTransactions || []}
            />
          </Box>
        </Box>
      </DefaultLayout>

      {/* <PushModal
        isOpen={isPushModalOpen}
        onClose={handleCloseModal}
        onSubmit={handlePush}
        modalTitle={modalTitle}
        amount={amount}
        setAmount={setAmount}
        buttonTitle="Submit"
        cancelText="Cancel"
      />

      {isQRModalOpen && (
        <PushPaymentQR
          walletAddress={walletAddress}
          response={response}
          onClose={handleCloseQRModal}
        />
      )} */}
    </>
  );
};

export default Transfer;
