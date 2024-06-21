import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  tabClasses,
  TextField,
  InputLabel,
  CircularProgress,
  useTheme,
} from "@mui/material";
import Deposit from "../../../public/explorer/deposit.svg";
import Transfer from "../../../public/explorer/transfer.svg";
import Image, { StaticImageData } from "next/image";
import History from "../../../public/explorer/history.svg";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { CardContainer, ItemsColumn, ItemsRow } from "@/styles/instant-styles";
import { useQuery, useMutation } from "@apollo/client";
import {
  GET_FIAT_WALLET_QUERY,
  FIAT_WALLET_SEND_MONEY,
} from "../../queries/payment";
import DefaultLayout from "@/components/layouts";
import SkeletonLoader from "@/components/SkeletonLoader/SkeletonLoader";
import { useRouter } from "next/router";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { useAuth } from "@/context/AuthProvider";
import { formattedNumber } from "@/utils";
import { BlueButton } from "@/styles/Buttons";
import toast from "react-hot-toast";

interface ExploreProps {
  title: string;
  icon: StaticImageData;
  link: string;
}

const Explore = () => {
  const theme = useTheme();
  const [hideAmounts, setHideAmounts] = useState(false);
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");

  const { user } = useAuth();
  const handleToggleAmountVisibility = () => {
    setHideAmounts(!hideAmounts);
  };

  const {
    loading: walletLoading,
    error,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(GET_FIAT_WALLET_QUERY, {
    variables: {},
  });

  const [
    fiatWalletSendMoney,
    { loading: fiatWalletSendMoneyLoading, error: fiatWalletSendMoneyError },
  ] = useMutation(FIAT_WALLET_SEND_MONEY);

  const sendFiatToUserWithPhoneNumber = async () => {
    try {
      const response = await fiatWalletSendMoney({
        variables: {
          data: {
            amount: amount,
            phone: phone,
          },
        },
      });

      toast.success(response?.data?.fiatWalletSendMoney.msg);
      refetchWallet();
      router.back();
    } catch (error) {
      toast.error(fiatWalletSendMoneyError?.message || "Error sending money");
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      refetchWallet();
    }, 1000 * 60);
    return () => clearInterval(interval);
  }, [refetchWallet]);

  const renderWalletContent = () => {
    if (walletLoading) {
      return <SkeletonLoader numberOfSkeletons={5} variant="largeCard" />;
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
                {hideAmounts ? "***" : wallet?.fiatWallet?.fiat.symbol || "KES"}
              </span>
              <span
                className="currency"
                style={{ fontWeight: "bold", fontSize: "18px" }}
              >
                {hideAmounts
                  ? "********"
                  : formattedNumber(wallet?.fiatWallet?.balance)}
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
        <Box sx={{ background: theme.palette.background.default, p: "2%" }}>
          {renderWalletContent()}
          {/* Load wallet */}
          <Box
            sx={{
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
            }}
          >
            <Typography variant="h3">Send Money</Typography>

            <Box>
              <InputLabel>Phone Number</InputLabel>
              <TextField
                placeholder="Receiver Phone Number"
                sx={{ width: "100%" }}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </Box>

            <Box>
              <InputLabel>Amount</InputLabel>
              <TextField
                placeholder="Amount to Send"
                sx={{ width: "100%" }}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </Box>

            <BlueButton onClick={() => sendFiatToUserWithPhoneNumber()}>
              {fiatWalletSendMoneyLoading ? (
                <CircularProgress
                  sx={{ color: theme.palette.cardBorder.default }}
                />
              ) : (
                "Send"
              )}
            </BlueButton>
          </Box>
        </Box>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default Explore;
