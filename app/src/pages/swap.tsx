import React, { useState } from "react";
import DefaultLayout from "@/components/layouts";
import { BlueButton } from "@/styles/Buttons";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import SwapModal from "./wallet/swapModal";
import { SWAP_TOKEN_INPUT } from "@/queries/swap";
import { useMutation } from "@apollo/client";

const swap = () => {
  const [isSwapModalOpen, setIsSwapModalOpen] = useState(false);
  const [figure, setFigure] = useState("");

  const [swapTokens] = useMutation(SWAP_TOKEN_INPUT);

  // Function to open the modal
  const handleOpenModal = () => {
    setIsSwapModalOpen(true);
  };

  // Function to close the modal
  const handleCloseModal = () => {
    setIsSwapModalOpen(false);
  };

  const handleSwapSubmit = async (
    tokenIn: string,
    tokenOut: string,
    amountIn: string
  ) => {
    try {
      console.log("Submitting swap with", { tokenIn, tokenOut, amountIn });

      const { data } = await swapTokens({
        variables: {
          data: {
            tokenIn,
            tokenOut,
            amountIn,
          },
        },
      });

      if (data && data.swapTokens) {
        console.log("Swap result:", data.swapTokens);
      } else {
        console.error("No data returned from the swapTokens mutation.");
      }
    } catch (error) {
      console.error("Error swapping tokens:", error);
    }

    handleCloseModal();
  };

  return (
    <DefaultLayout>
      <Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginBottom: "3rem",
          }}
        >
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontSize: "2rem",
              fontWeight: "600",
              marginTop: "2rem",
            }}
          >
            {" "}
            Swap
            <span
              style={{
                color: "#D6FC3E",
              }}
            >
              &nbsp; Dollars,
            </span>{" "}
            and <br /> Digital Assets
          </Typography>
          <Typography sx={{ fontFamily: "DM Sans" }}>
            Instantly swap assets peer-to-peer with real-time, secure and
            efficient transactions. Experience seamless, decentralized trading
            today
          </Typography>
          <Box
            sx={{
              background: "#212126",
              borderRadius: "15px",
              padding: "10px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "1.5rem",
              gap: "1px"
            }}
          >
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontSize: "1.2rem",
                fontWeight: "600",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                alignItems: "flex-start",
              }}
            >
              Dollars' Assets
              <Image
                src="/coing.svg"
                height={50}
                width={100}
                alt=""
              />
            </Typography>
            <Box >
              <Image src="/Swap.svg" height={160} width={200} alt="" />
            </Box>
          </Box>
          <BlueButton sx={{ fontFamily: "DM Sans" }} onClick={handleOpenModal}>
            Start Swapping
          </BlueButton>
        </Box>
      </Box>

      {isSwapModalOpen && (
        <SwapModal
          isOpen={isSwapModalOpen}
          onClose={handleCloseModal}
          onSubmit={handleSwapSubmit}
          modalTitle="Swap Your Assets" 
          Amount={figure}
          setAmount={setFigure}
          assetOptions={[
            { value: "USDT", label: "USDT" },
            { value: "USDC", label: "USDC" },
            { value: "BNB", label: "BNB" },
          ]}
        />
      )}
    </DefaultLayout>
  );
};

export default swap;
