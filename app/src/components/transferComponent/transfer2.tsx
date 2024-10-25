import { Box, Button, Grid, styled, Typography, useTheme,  } from "@mui/material";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Send from "../../../public/explorer/send.svg";
import cd from "../../../public/explorer/cd.svg";
import ld from "../../../public/explorer/ld.svg";
import pd from "../../../public/explorer/pd.svg";
import Deposit from "../../../public/explorer/deposit.svg";
import Claim from "../../../public/explorer/claim.svg";
import DefaultLayout from "../layouts";
import { useMutation, useQuery } from "@apollo/client";
import { PAY_PUSH_MUTATION } from "@/queries/pushpay";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { FIAT_TRANSACTION_QUERY } from "@/queries/payment";
import TransactionsTable from "../wallet/transactions";
import { usePriceContext } from "@/context/PriceContext";
import PushTransferModal from "./push";
import PullTransferModal from "./pull";
import ClaimTransferModal from "./claim";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";

interface ExploreProps {
  title: string;
  icon: StaticImageData;
  link?: string;
}

const Transfer2 = () => {
  const { currency: selectedCurrency, convertPrice } = usePriceContext();
  const [isPushModalOpen, setIsPushModalOpen] = useState(false);
  const [isPullModalOpen, setIsPullModalOpen] = useState(false);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [tokens, setTokens] = useState<any>([]);
  const router = useRouter();

  //claim data
  const [claimData, setClaimData] = useState<{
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

  // use hooks
  const [payPush, { loading: pushLoading, error: pushError }] =
    useMutation(PAY_PUSH_MUTATION);

  // Check query params for isClaimModal
  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const isClaimModal = queryParams.get("isClaimModal");
    const isPullModal = queryParams.get("isPullModal");
    // console.log(isClaimModal);

    

    if (isClaimModal === "true") {
      setIsClaimModalOpen(true); // Open the Claim modal if the parameter is true
    }

    if (isPullModal === "true") {
      setIsPullModalOpen(true); // Open the Pull modal if the parameter is true
    }
  }, [router]);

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

  const handleOpenModal = (title: string) => {
    if (title === "Push") {
      setIsPushModalOpen(true);
    } else if (title === "Pull") {
      setIsPullModalOpen(true);
    } else if (title === "Claim") {
      setIsClaimModalOpen(true);
    } 
  };

  const handleClosePushModal = () => setIsPushModalOpen(false);
  const handleClosePullModal = () => setIsPullModalOpen(false);
  const handleCloseClaimModal = () => setIsClaimModalOpen(false);

  const Menu = [
    {
      title: "Push",
      icon: "/explorer/send.svg",
      text2: "(send)",
      link: "",
    },
    {
      title: "Pull",
      icon: "/explorer/withdraw.svg",
      text2: "(Receive)",

      link: "/wallet/deposit",
    },
    {
      title: "Claim",
      icon: "/explorer/deposit.svg",
      link: "",
    },
    {
      title: "Transactions",
      icon: "/explorer/history.svg",
      link: "/wallet/cashier",
    },
  ];

  

  const handleSeeMore = () => {
    router.push('/wallet/cashier'); // Route to transactions page
  };

  return (
    <>
      <DefaultLayout pageTitle="Transfer" noPadding>
        <Box
          sx={{
            background: theme.palette.background.default,
            padding: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: "1rem",
            overflow: "hidden",
            transition: "filter 0.3s ease",
            filter:
              isPushModalOpen || isPullModalOpen || isClaimModalOpen
                ? "blur(3px)"
                : "none",
            width: "auto",
            height: "auto",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "start",
              gap: "1rem",
              paddingTop: "2rem",
              paddingRight: "30px",
            }}
          >
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 700,
                fontSize: "32px",
                lineHeight: "48px",
              }}
            >
              Transfer {""}
              <span style={{ color: "#D6FC3E" }}>Money</span> to <br /> Anyone,
              Anywhere
              <br />
              Anytime
            </Typography>
            {/* <Typography
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "28px",
                mt: "20px",
                mb: "20px",
              }}
            >
              Send, Receive and Withdraw money across borders seamlessly and
              securely the way you want. The smart way to pay and get paid
            </Typography> */}
          </Box>

          <FlexRowItems
            sx={{
              mt: "20px",
              alignItems: "center",
              justifyContent: "center",
              display: "flex",
              gap: "5px",
            }}
          >
            {Menu.map((item, index) => (
              
              <Box
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "100%",
                  // border: "1px solid red",
                }}
                onClick={() => {
                  if (item.title === "Push") {
                    handleOpenModal(item.title);
                  } else if (item.title === "Pull") {
                    handleOpenModal(item.title);
                  } else if (item.title === "Claim") {
                    handleOpenModal(item.title);
                  } else if (item.title === "Transactions") {
                    router.push('/wallet/cashier');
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
                    borderRadius: "8px",
                    padding: "10px",
                    width: "78.75px",
                    height: "72px",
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
                      display: "flex",
                      flexDirection: "column",
                      gap:0,
                    }}
                  >
                    {item.title}
                    <span>{item.text2}</span>
                  </Box>
                </Box>
              </Box>
            ))}
          </FlexRowItems>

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
            <Box sx={{ mb: 8 }}>
              <TransactionsTable
                isLoading={transactionsLoading}
                isError={!!transactionsError}
                transactions={transactions?.fiatTransactions || []}
              />
            </Box>

            <Button
            onClick={handleSeeMore}
            sx={{
              color: "#FFFFFF",
              textTransform: "none",
              margiBottom: "2rem",
              fontSize: "14px",
              fontFamily: "DM Sans",
              backgroundColor: "#1C1C21",
              "&:hover": {
                backgroundColor: "#2D2D35",
              },
            }}
          >
            See More
          </Button>
          </Box>

          <PushTransferModal
            open={isPushModalOpen}
            onClose={handleClosePushModal}
          />
          <PullTransferModal
            open={isPullModalOpen}
            onClose={handleClosePullModal}
          />
          <ClaimTransferModal
            open={isClaimModalOpen}
            onClose={handleCloseClaimModal}
          />
        </Box>
      </DefaultLayout>
    </>
  );
};

export default Transfer2;
