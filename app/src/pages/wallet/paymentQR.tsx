import DefaultLayout from "@/components/layouts";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import {
  Autocomplete,
  Box,
  Button,
  Modal,
  Typography,
  useTheme,
} from "@mui/material";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import QRCodeComponent from "./QRCodeComponent";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { useQuery } from "@apollo/client";
import { ShareSocial } from "react-share-social";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter } from "next/router";
import { FlexColumnItems, FlexRowItems } from "@/styles/account-styles";
import { CRYPTO_WALLET } from "@/queries/explore";
import { TextField } from "@mui/material";

import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import toast from "react-hot-toast";

export const cryptoData = [
  { code: "BTC", label: "BTC", imageSrc: "/BTC1.png", minDeposit: "" },
  { code: "ETH", label: "ETH", imageSrc: "/ETH.png", minDeposit: "" },
  { code: "USDT", label: "USDT", imageSrc: "/USDT.webp", minDeposit: "" },
  { code: "BNB", label: "BNB", imageSrc: "/BNB.svg", minDeposit: "" },
  { code: "USDC", label: "USDC", imageSrc: "/USDC.webp", minDeposit: "" },
];

const PaymentQR = () => {
  const theme = useTheme();
  const [tokens, setTokens] = useState<any>([]);
  const router = useRouter();
  const [selectAsset, setSelectedAsset] = useState("");
  const [canShare, setCanShare] = useState(true);

  console.log(selectAsset);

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

  const userWalletAddress = currentUserData?.currentUser?.pkAddress || "";

  const handleCopy = () => {
    if (userWalletAddress.trim() !== "") {
      navigator.clipboard.writeText(userWalletAddress);
      toast.success("Address copied");
    }
  };

  const handleShare = async () => {
    if (navigator.canShare && navigator.canShare({ text: userWalletAddress })) {
      try {
        await navigator.share({
          text: `Here's my public key address: ${userWalletAddress}`,
        });
      } catch (error) {
        console.error("Error sharing content", error);
      }
    }
  };

  useEffect(() => {
    if (!navigator.canShare) {
      setCanShare(false);
    }
  }, []);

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
        <Box
          sx={{
            mb: "20px",
          }}
        >
          <ArrowBackIcon
            sx={{
              color: "#D6FC3E",
              cursor: "pointer",
            }}
            onClick={() => router.back()}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            "*": {
              fontFamily: "DM Sans",
            },
            header: {
              fontSize: "14px",
            },
          }}
        >
          <header>Receiver Network</header>
          <Box
            sx={{
              display: "flex",
              color: "#6C757D",
              width: "100%",
              height: "38px",
              borderRadius: "4px",
              background: "#212126",
              // border:"1px solid #6C757D",
              alignItems: "center",
              padding: "0 15px",
              fontSize: "14px",
              mt: "10px",
            }}
          >
            BSC
          </Box>
          <CustomAutocompelete
            data={cryptoData}
            label="Select asset to receive crypto"
            setSelectedAsset={setSelectedAsset}
          />
          <QRCodeComponent value={userWalletAddress} />
          <FlexRowItems
            sx={{
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",

              ".share_btn": {
                display: "flex",
                borderRadius: "50%",
                minWidth: "32px",
                minHeight: "32px",
                alignItems: "center",
                justifyContent: "center",
                background: "#212126",
                color: "#fff",
              },

              svg: {
                width: "20px",
              },
            }}
          >
            <Button
              sx={{
                textTransform: "none",
                minWidth: "80px",
                background: "#212126",
                borderRadius: "15px",
                color: "#fff !important",
              }}
              onClick={handleCopy}
            >
              <ContentCopyOutlinedIcon
                sx={{ width: "15px !important", mr: "5px" }}
              />
              copy
            </Button>
            {canShare && (
              <Button className="share_btn" onClick={handleShare}>
                <FileUploadOutlinedIcon />
              </Button>
            )}
          </FlexRowItems>
        </Box>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

export default PaymentQR;

interface CryptoDataProps {
  code: string;
  label: string;
  imageSrc: string;
  minDeposit?: string;
}

export const CustomAutocompelete = ({
  data,
  label,
  styles,
  setSelectedAsset,
}: {
  data: CryptoDataProps[];
  label?: string;
  styles?: any;
  setSelectedAsset: any;
}) => {
  return (
    <Autocomplete
      id="select-assets"
      sx={{
        width: "100%",
        mt: "25px",
        height: "38px !important",
        label: {
          margin: "0 !important",
        },
        ...styles,
      }}
      options={data}
      autoHighlight={false}
      getOptionLabel={(option) => option.label}
      onChange={(event, value) => {
        // Correctly setting the selected asset when an option is selected
        setSelectedAsset(value ? value.label : "");
      }}
      renderOption={(props, option) => {
        const { key, ...optionProps } = props;
        // setSelectedAsset(option.label)

        return (
          <Box
            key={key}
            component="li"
            sx={{
              "& > img": { mr: 2, flexShrink: 0 },
              span: {
                color: "gray",
                fontSize: "12px",
                marginLeft: "30px",
              },
            }}
            {...optionProps}
          >
            <img
              loading="lazy"
              width="20"
              srcSet={option.imageSrc}
              src={option.imageSrc}
              alt=""
            />
            {option.label}{" "}
            {option.minDeposit && (
              <span>minimun deposit is {option.minDeposit}</span>
            )}
          </Box>
        );
      }}
      renderInput={(params) => (
        <TextField {...params} label={label ? label : ""} />
      )}
    />
  );
};
