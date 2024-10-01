import { Box, Button, Grid, styled, Typography, useTheme } from "@mui/material";
import Image, { StaticImageData } from "next/image";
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
import { fontFamily, width } from "@mui/system";
import CurrencyComponent from "./currencyRates";

const TButton = styled(Button)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#D6FC3E",
  // not capitalaizing texts
  textTransform: "none",
  width: "100%",
  height: "50px",
  borderRadius: "8px",
  fontFamily: "DM Sans",
  fontWeight: 700,
  fontSize: "14px",
  color: "#131316",
  cursor: "pointer",
  // hover
  "&:hover": {
    background: "#D6FC3E",
  },
});

const SupportedCountriesData = [
  {
    name: "Kenya",
    image: "/kenya.png",
  },
  {
    name: "Uganda",
    image: "/uganda.png",
  },
  // {
  //   name: "Nigeria",
  //   image: "/nigeria.png",
  // },
  // {
  //   name: "Tanzania",
  //   image: "/tanzania.png",
  // },
  {
    name: "Rwanda",
    image: "/rwanda.png",
  },
  // {
  //   name: "Ghana",
  //   image: "/ghana.png",
  // },
];

interface ExploreProps {
  title: string;
  icon: StaticImageData;
  link?: string;
}

const Transfer = () => {
  const { currency: selectedCurrency, convertPrice } = usePriceContext();
  const [isPushModalOpen, setIsPushModalOpen] = useState(false);
  const [isPullModalOpen, setIsPullModalOpen] = useState(false);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [amount, setAmount] = useState("");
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
      link: "",
    },
    {
      title: "Pull",
      icon: "/explorer/withdraw.svg",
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
      link: "/wallet",
    },
  ];

  return (
    <>
      <DefaultLayout pageTitle="Transfer" noPadding>
        <Box
          sx={{
            background: theme.palette.background.default,
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            overflow: "hidden",
            transition: "filter 0.3s ease",
            filter:
              isPushModalOpen || isPullModalOpen || isClaimModalOpen
                ? "blur(3px)"
                : "none",
            width: "auto",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              paddingTop: "2rem",
              // paddingLeft: "4px",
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
            <Typography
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
            </Typography>
          </Box>

          {/* <FlexRowItems sx={{ mt: "10px" }}>
            {Menu.map((item, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "100%",
                }}
                onClick={() => {
                  if (item.title === "Push") {
                    handleOpenModal(item.title);
                  } else if (item.title === "Pull") {
                    handleOpenModal(item.title);
                  } else if (item.title === "Claim") {
                    handleOpenModal(item.title);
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
                    }}
                  >
                    {item.title}
                  </Box>
                </Box>
              </Box>
            ))}
          </FlexRowItems> */}
          {/* <TButton onClick={() => router.push("/transfer2")}>Get Started</TButton> */}

          <FlexRowItems
            sx={{
              background: "#1C1C21",
              borderRadius: "8px",
              width: "100%",
              height: "166px",
              alignItems: "center",
              marginTop: "35px",
              justifyContent: "space-between",
              padding: "20px",
              p: {
                fontFamily: "DM Sans",
                fontSize: "18px",
                fontWeight: 700,
                color: "#fff",
              },
            }}
          >
            <p>
              Seamless,
              <br />
              Secure
              <br />
              Transfer
            </p>
            <Image src="/seamless.png" height={70} width={178} alt="" />
          </FlexRowItems>

          <TButton onClick={() => router.push("/transfer2")}>Get Started</TButton>

{/* 
          <ComponentWithImage>
            <header>
              Requesting &<br /> Accepting &nbsp;<span>Payments</span>&nbsp;
              <br />
              Shouldn’t Be Hard
            </header>
            <img src="/requestingAccepting.png" alt="requestingAccepting" />
          </ComponentWithImage> */}

          <ComponentWithImage>
            <header>
              Currency &nbsp;<span>Rates</span>&nbsp; at the Palm of your Hands
            </header>
            <p>Access live rates of the currencies you care about</p>
            <CurrencyComponent />
          </ComponentWithImage>

          <ComponentWithImage>
            <header>
              Global &nbsp;<span>Money Transfer</span>
            </header>
            <p>
              Request, send, receive money from anywhere in the world, However
              you want.
            </p>
            <img src="/map2.png" alt="requestingAccepting" />
          </ComponentWithImage>
          <ComponentWithImage>
            <header>
              Supported &nbsp;<span>Countries</span>
            </header>
            <p>
              You can now send and receive money in 6 African countries. More
              coming soon
            </p>
            <FlexColumnItems>
              {SupportedCountriesData.map((country, index) => (
                <CountryListBox key={index}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <img src={country.image} alt={country.name} />
                    <span className="name">{country.name}</span>
                  </Box>
                  {/* <span className="arrow">{">"}</span> */}
                </CountryListBox>
              ))}
            </FlexColumnItems>
          </ComponentWithImage>

          {/* <Box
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
          </Box> */}

          {/* <PushTransferModal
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
          /> */}
        </Box>
      </DefaultLayout>
    </>
  );
};

export default Transfer;

const ComponentWithImage = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  // alignItems: "center",

  header: {
    fontFamily: "DM Sans",
    fontSize: "32px",
    fontWeight: 700,
    color: "#fff",
    lineHeight: "48px",
    marginTop: "30px",
  },
  p: {
    fontFamily: "DM Sans",
    fontSize: "16px",
    fontWeight: 400,
    color: "#fff",
    marginTop: "10px",
  },
  img: {
    width: "100%",
    height: "auto",
    marginTop: "20px",
  },
  span: {
    color: "#D8FB49",
  },
}));

const CountryListBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "10px",
  background: "#1C1C21",
  borderRadius: "8px",
  marginTop: "18px",

  img: {
    width: "40px !important",
    height: "40px !important",
    borderRadius: "50%",
    margin: "0 !important",
  },

  ".name": {
    display: "flex",
    fontFamily: "Montserrat",
    fontSize: "14px",
    fontWeight: 400,
    color: "#fff",
    marginLeft: "10px",
  },

  ".arrow": {
    color: "#575B66",
  },
}));
