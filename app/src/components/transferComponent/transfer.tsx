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

  const handleSubmitPush = (amount: string) => {
    setIsPushModalOpen(false);
    setWalletAddress("");
    setIsQRModalOpen(true);
  };
  // use hooks
  const [payPush, { loading: pushLoading, error: pushError }] =
    useMutation(PAY_PUSH_MUTATION);

  //  actions
  const handlePush = async (opts: {
    amount: string;
    email: string;
    name?: string;
    phone: string;
    method: string;
    token?: string;
  }) => {
    try {
      const { data } = await payPush({
        variables: {
          data: {
            amount: opts.amount,
            email: opts.email,
            name: opts.name,
            phone: opts.phone,
            method: opts.method,
            token: opts.token,
          },
        },
      });

      if (data?.payPush) {
        console.log("data", data);
        setIsQRModalOpen(true);

        setResponse({
          email: data.payPush.email,
          link: data.payPush.link,
          message: data.payPush.message,
          token: data.payPush.token,
        });
        toast.success("Payment link generated successfully");
      }
      setIsPushModalOpen(false);
    } catch (error) {
      setIsQRModalOpen(false);
      console.error("error", error);
      if (pushError?.message) {
        toast.error(pushError.message);
      }
      toast.error("An error occurred while processing your request");
    }
  };

  const Menu: ExploreProps[] = [
    {
      title: "Push",
      icon: Send,
      link: "/transfer/push",
    },
    {
      title: "Pull",
      icon: Deposit,
      link: "/transfer/pull-reqeust",
    },
    {
      title: "Claim",
      icon: Claim,
      link: "/transfer/claim",
    },
  ];

  const transactions: Transaction[] = [
    { id: 1, type: "Push", amount: 31.54, status: "Completed" },
    { id: 2, type: "Claim", amount: 31.54, status: "Completed" },
    { id: 3, type: "Pull", amount: 54.55, status: "Completed" },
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
            {transactions.map((transaction) => (
              <Box
                key={transaction.id}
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
                  {transaction.id}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "DM Sans",
                    fontWeight: 500,
                    fontSize: "12px",
                    color: "#FFF",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  {transaction.type}
                  <Image
                    src={
                      transaction.type === "Push"
                        ? pd
                        : transaction.type === "Claim"
                        ? cd
                        : ld
                    }
                    width={8}
                    height={7}
                    alt={transaction.type}
                  />
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "DM Sans, Montserrat",
                    fontWeight: 400,
                    fontSize: "10px",
                    color: "#575B66",
                  }}
                >
                  {transaction.amount}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "DM Sans",
                    fontWeight: 400,
                    fontSize: "10px",
                    color: "#00B67A",
                    border: "0.5px solid #00D25B",
                    textAlign: "center",
                    borderRadius: "4px",
                    padding: "4px 10px",
                  }}
                >
                  {transaction.status}
                </Typography>
              </Box>
            ))}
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
