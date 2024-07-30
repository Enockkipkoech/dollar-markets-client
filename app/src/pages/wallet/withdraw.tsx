import React, { useState } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import { BlueButton } from "@/styles/Buttons";
import WithdrawModal from "./cryptoSendModal";
import DefaultLayout from "@/components/layouts";
import { CardContainer, ItemsColumn, ItemsRow } from "@/styles/instant-styles";
import { GET_FIAT_WALLET_QUERY } from "@/queries/payment";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useQuery } from "@apollo/client";
import Image from "next/image";
import { formattedNumber } from "@/utils";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter } from "next/router";

const Withdraw = () => {
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [hideAmounts, setHideAmounts] = useState(false);
  const [Address, setAddress] = useState("");
  const [Amount, setAmount] = useState("");
  const theme = useTheme();
  const router = useRouter();

  const {
    loading: walletLoading,
    error,
    data: wallet,
    refetch: refetchWallet,
  } = useQuery(GET_FIAT_WALLET_QUERY, {
    variables: {},
  });

  const handleOpenModal = () => {
    setIsOtpModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsOtpModalOpen(false);
  };

  const handleToggleAmountVisibility = () => {
    setHideAmounts(!hideAmounts);
  };


  const handleWithdraw = async (asset:  string, amountIn: string) => { };

  return (
    <>
      <DefaultLayout>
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
        <Box>
          <Box>
            <CardContainer
              sx={{
                background: theme.palette.background.default,
              }}
            >
              <ItemsRow>
                <ItemsColumn sx={{ gap: "0px" }}>
                  <ItemsRow sx={{ gap: "10px" }}>
                    <span
                      className="title"
                      style={{
                        fontFamily: "Montserrat",
                        fontSize: "14px",
                        color: "#575B66",
                        fontWeight: "400",
                      }}
                    >
                      Balance
                    </span>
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
                    style={{
                      gap: "4px",
                      paddingTop: "1rem",
                      paddingBottom: "1rem",
                    }}
                  >
                    <span
                      className="balance"
                      style={{
                        fontFamily: "DM Sans, Montserrat",
                        fontSize: "1rem",
                        alignItems: "bottom",
                        fontWeight: "400",
                      }}
                    >
                      {hideAmounts
                        ? "***"
                        : wallet?.fiatWallet?.fiat.symbol || "KES"}
                    </span>
                    <span
                      className="currency"
                      style={{
                        fontWeight: "400",
                        fontSize: "30px",
                        fontFamily: "DM Sans, Montserrat",
                        marginBottom: "7px",
                      }}
                    >
                      {hideAmounts
                        ? "********"
                        : formattedNumber(wallet?.fiatWallet?.balance)}
                    </span>
                  </ItemsRow>
                </ItemsColumn>
                {/* graph */}
                <Image
                  src="/explorer/graph.svg"
                  width={74}
                  height={41}
                  alt="Graph"
                />
              </ItemsRow>
            </CardContainer>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "2rem 0",
              gap: "10px",
            }}
          >
            <Typography sx={{ fontFamily: "DM Sans" }}>
              Click button to initiate withdraw funds
            </Typography>
            <BlueButton
              onClick={handleOpenModal}
              sx={{ fontFamily: "DM Sans" }}
            >
              Withdraw
            </BlueButton>
          </Box>
        </Box>

        <WithdrawModal
          isOpen={isOtpModalOpen}
          onClose={handleCloseModal}
          Address={Address}
          setAddress={setAddress}
          onSubmit={handleWithdraw}
          Amount={Amount}
          setAmount={setAmount}
          ButtonTitle="Continue"
          AddressLabel="0xr...wuy5"
          cancelText="Cancel"
          modalTitle="Wallet"
        />
      </DefaultLayout>
    </>
  );
};

export default Withdraw;
