import React, { useState } from "react";
import {
  Box,
  Button,
  Grid,
  Typography,
  Tooltip,
  Tab,
  Tabs,
  useTheme,
} from "@mui/material";
import Image from "next/image";
import QRCodeComponent from "@/pages/wallet/QRCodeComponent";
import MoneyPushedModal from "./moneyPushedModal";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { useQuery } from "@apollo/client";

interface PushPaymentQRProps {
  walletAddress: string;
  onClose: () => void;
  response?: {
    email?: string;
    link: string;
    message: string;
    token?: string;
  };
}

const PushPaymentQR: React.FC<PushPaymentQRProps> = ({
  walletAddress,
  onClose,
  response,
}) => {
  const theme = useTheme();
  const [selectedTab, setSelectedTab] = useState(0);
  const [isMoneyPushedModalOpen, setIsMoneyPushedModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(true);

  const tabInfo = [
    {
      label: "Local Currency",
      tooltip:
        "A wallet used to store and manage physical or digital currency issued by a country's government.",
    },
    {
      label: "Crypto",
      tooltip:
        "A software application or hardware device used to store, send, and receive cryptocurrencies.",
    },
    {
      label: "Dollars",
      tooltip:
        "A specific type of local currency wallet designed to hold US dollars.",
    },
  ];

  const cryptoInfo = [
    {
      label: "USDT",
      tooltip: "",
      icon: "/usdt.svg",
    },
    {
      label: "BTC",
      tooltip: "",
      icon: "/btc.svg",
    },
    {
      label: "ETH",
      tooltip: "",
      icon: "/eth.svg",
    },
  ];

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setSelectedTab(newValue);
  };

  const {
    loading: currentUserLoading,
    refetch: refetchCurrentUser,
    data: currentUserData,
  } = useQuery(GET_CURRENT_USER_QUERY, {
    variables: {},
  });

  const pkAddress = currentUserData?.currentUser?.pkAddress || "";

  const handleCopy = () => {
    navigator.clipboard.writeText(pkAddress);
    alert("Address copied to clipboard!");
  };

  const handleConfirmDeposit = () => {
    setIsQRModalOpen(false); // Close the PushPaymentQR modal
    setIsMoneyPushedModalOpen(true); // Open the MoneyPushedModal
  };

  const handleCloseMoneyPushedModal = () => {
    setIsMoneyPushedModalOpen(false);
  };

  return (
    <>
      {isQRModalOpen && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "rgba(0, 0, 0, 0.8)",
            zIndex: 1000,
          }}
        >
          <Box
            sx={{
              background: theme.palette.background.paper,
              borderRadius: "16px",
              maxWidth: "375px",
              height: "auto",
              width: "90%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px",
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 700,
                fontSize: "24px",
                color: "var(--white-100, #FFF)",
                textAlign: "flex-start",
                marginBottom: "10px",
              }}
            >
              Top up Local Currencies
            </Typography>

            <Box sx={{ width: "100%", marginBottom: "24px" }}>
              <Tabs
                value={selectedTab}
                onChange={handleTabChange}
                aria-label="wallet tabs"
                TabIndicatorProps={{
                  style: {
                    backgroundColor: "#D6FC3E",
                    borderRadius: "15px",
                    height: "3px",
                  },
                }}
                sx={{
                  "& .MuiTab-root": {
                    textTransform: "none",
                    fontFamily: "DM Sans",
                    fontSize: "14px",
                    fontWeight: "400",
                  },
                  "& .Mui-selected": {
                    color: "#FFF !important",
                  },
                  "& .MuiTabs-flexContainer": {
                    justifyContent: "space-around",
                  },
                }}
              >
                {tabInfo.map((tab, index) => (
                  <Tab
                    key={index}
                    label={tab.label}
                    icon={
                      <Tooltip title={tab.tooltip} arrow>
                        <img
                          src="/TI.svg"
                          alt={`${tab.label} info`}
                          style={{
                            width: 9,
                            height: 9,
                            position: "absolute",
                            right: "7px",
                            top: 22,
                            cursor: "help",
                          }}
                        />
                      </Tooltip>
                    }
                    iconPosition="end"
                  />
                ))}
              </Tabs>
            </Box>

            <Grid
              container
              spacing={1}
              sx={{
                marginBottom: "32px",
                width: "fit-content",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {cryptoInfo.map((crypto, index) => (
                <Grid item xs={4} key={index}>
                  <Tooltip title={crypto.tooltip} arrow>
                    <Button
                      variant="outlined"
                      sx={{
                        fontFamily: "DM Sans",
                        textTransform: "none",
                        width: "100%",
                        height: "23px",
                        borderRadius: "4px",
                        color: theme.palette.text.primary,
                        border: "1px solid transparent",
                        display: "flex",
                        flexDirection: "row",
                        gap: "10px",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: theme.palette.cardBg.main,
                        "&:hover": {
                          backgroundColor: theme.palette.cardBg.main,
                        },
                      }}
                    >
                      <Image
                        width={13}
                        height={13}
                        src={crypto.icon}
                        alt={crypto.label}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 500,
                          marginTop: "8px",
                          color: theme.palette.text.secondary,
                          fontSize: "12px",
                          height: "23px",
                        }}
                      >
                        {crypto.label}
                      </Typography>
                    </Button>
                  </Tooltip>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ marginBottom: "32px" }}>
              <QRCodeComponent value={walletAddress} />
            </Box>

            <Box
              sx={{
                background: theme.palette.cardBg.main,
                padding: "12px 16px",
                borderRadius: "8px",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "24px",
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  fontFamily: "DM Sans",
                  color: theme.palette.text.secondary,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  fontWeight: 400,
                  fontSize: "12px",
                }}
              >
                {pkAddress.substring(0, 10) + "..." + pkAddress.slice(-4)}
              </Typography>
              <Button
                onClick={handleCopy}
                sx={{ minWidth: "auto", padding: 0 }}
              >
                <Image width={20} height={20} src="/GC.svg" alt="Copy" />
              </Button>
            </Box>

            <Button
              variant="contained"
              onClick={handleConfirmDeposit}
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 700,
                fontSize: "14px",
                textTransform: "none",
                width: "100%",
                borderRadius: "8px",
                backgroundColor: "#D6FC3E",
                color: "#131316",
                marginBottom: "16px",
                padding: "10px 16px",
                "&:hover": {
                  backgroundColor: "#D6FC3E",
                },
              }}
            >
              Confirm Deposit
            </Button>

            <Button
              onClick={onClose}
              variant="text"
              sx={{
                fontFamily: "DM Sans",
                fontWeight: 700,
                fontSize: "14px",
                textTransform: "none",
                width: "100%",
                color: theme.palette.text.secondary,
              }}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      )}

      {/* MoneyPushedModal */}
      {isMoneyPushedModalOpen && (
        <MoneyPushedModal
          isOpen={isMoneyPushedModalOpen}
          onClose={handleCloseMoneyPushedModal}
          pushNumber="123456789"
          shareableLink="https://example.com/push/123456789"
        />
      )}
    </>
  );
};

export default PushPaymentQR;
