import DefaultLayout from "@/components/layouts";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { Box, Button, Modal, Typography, useTheme } from "@mui/material";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import QRCodeComponent from "./QRCodeComponent";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { useQuery } from "@apollo/client";
import { ShareSocial } from "react-share-social";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter } from "next/router";
import { FlexColumnItems } from "@/styles/account-styles";
import { CRYPTO_WALLET } from "@/queries/explore";
import { TextField } from "@mui/material";

const PaymentQR = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [tokens, setTokens] = useState<any>([]);
  const router = useRouter();

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const {
    loading: walletLoading,
    error,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(CRYPTO_WALLET);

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
    // alert("Address copied to clipboard!");
  };

  const [selectAsset, setAsset] = useState("");

  const handleAssetChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    console.log(event.target.value);
    setAsset(event.target.value);
  };

  const formatPkAddress = (address: string) => {
    if (!address) return "";
    const firstPart = address.slice(0, 10);
    const lastPart = address.slice(-10);
    return `${firstPart}....${lastPart}`;
  };

  const shortenedPkAddress = formatPkAddress(pkAddress);

  useEffect(() => {
    if (!currentUserLoading && currentUserData?.currentUser?.pkAddress) {
      const fullAddress = currentUserData.currentUser.pkAddress;
    }
    if (wallet) {
      setTokens(wallet.myCryptoWallet);
    }
  }, [currentUserLoading, currentUserData]);

  return (
    <DefaultLayout>
      <AuthRequireWrapper>
        <Box sx={{ mt: 1 }}>
          <ArrowBackIcon
            sx={{
              color: theme.palette.secondary.main,
              marginRight: "90%",
              cursor: "pointer",
            }}
            onClick={() => router.push("/wallet")}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "70vh",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              width: "100%",
              gap: "1.5rem",
              margin: "auto",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: "10px",
                alignItems: "center",
                margin: "auto",
              }}
            >
              {/* <Image
                width={18}
                height={18}
                src="/currency/usdt_circle.png"
                alt="QR Code"
              /> */}

              <FlexColumnItems>
                {tokens.length > 0 && (
                  <select
                    id="select-items"
                    value={selectAsset}
                    onChange={handleAssetChange}
                    style={{
                      fontSize: "12px",
                      borderRadius: "4px",
                      border: "none",
                      marginTop: "2px",
                      color: "#575B66",
                      lineHeight: "14px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "flex-start",
                      background: "#232329",
                      fontFamily: "DM Sans",
                      width: "100%",
                      padding: "10px 5rem",
                    }}
                  >
                    {tokens.map((option) => (
                      <option key={option.address} value={option.address}>
                        {option.symbol}
                      </option>
                    ))}
                  </select>
                )}
              </FlexColumnItems>
              <Typography
                sx={{
                  fontSize: "9.8px",
                  fontFamily: "DM Sans",
                  padding: "5px 10px",
                  background: "#212126",
                  borderRadius: "4px",
                  color: "#6C7293",
                  fontWeight: 400,
                }}
              >
                BSC
              </Typography>
            </Box>
            <QRCodeComponent value={pkAddress} />
            <TextField
              variant="outlined"
              fullWidth
              disabled
              value={shortenedPkAddress}
              InputProps={{
                style: {
                  color: "#FFFFFF",
                  backgroundColor: "#232329",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontFamily: "DM Sans",
                  padding: "0px",
                },
              }}
            />
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                width: "100%",
                gap: "15px",
              }}
            >
              <Button
                onClick={handleCopy}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  padding: "4px",
                  background: theme.palette.cardBg.main,
                  width: "100%",
                  borderRadius: "8px",
                }}
              >
                <Image width={33} height={33} src="/copy.svg" alt="Copy" />
                <Typography
                  sx={{
                    fontFamily: "DM Sans",
                    fontSize: "10px",
                    fontWeight: 400,
                    color: "#575B66",
                  }}
                >
                  Copy
                </Typography>
              </Button>
              <Button
                onClick={handleOpen}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  padding: "10px",
                  borderRadius: "8px",
                  background: theme.palette.cardBg.main,
                  width: "100%",
                }}
              >
                <Image width={33} height={33} src="/share.svg" alt="Share" />
                <Typography
                  sx={{
                    fontFamily: "DM Sans",
                    fontSize: "10px",
                    fontWeight: 400,
                    color: "#575B66",
                  }}
                >
                  Share
                </Typography>
              </Button>
            </Box>
          </Box>
        </Box>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="share-social-modal"
          aria-describedby="share-social-modal-description"
        >
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "100%",
              bgcolor: "inherit",
              boxShadow: 24,
              p: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              borderRadius: "10px",
            }}
          >
              <ShareSocial
                url={pkAddress}
                socialTypes={["facebook", "twitter", "whatsapp", "telegram"]}
                onSocialButtonClicked={(data) => console.log(data)}
              />
          </Box>
        </Modal>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};


export default PaymentQR;
