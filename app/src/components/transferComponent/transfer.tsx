import { Box, Grid, Typography, useTheme } from "@mui/material";
import Image, { StaticImageData } from "next/image";
import React, { useState } from "react";
import Send from "../../../public/explorer/send.svg";
import Deposit from "../../../public/explorer/deposit.svg";
import Receive from "../../../public/Receive.svg";
import WithDraw from "../../../public/explorer/withdraw.svg";
import { useRouter } from "next/router";
import SendModal from "@/pages/wallet/sendModal";
import WIthdrawFiatModal from "@/pages/wallet/withdrawFiatModal";
import DefaultLayout from "../layouts";

interface ExploreProps {
  title: string;
  icon: StaticImageData;
  link: string;
}

const Transfer = () => {
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");

  const theme = useTheme();
  const router = useRouter();

  const handleOpenModal = (title: string) => {
    if (title === "Withdraw") {
      setIsWithdrawModalOpen(true);
    } else {
      setModalTitle(title);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const Menu: ExploreProps[] = [
    {
      title: "Top Up",
      icon: Deposit,
      link: "",
    },
    {
      title: "Send",
      icon: Send,
      link: "",
    },
    {
      title: "Receive",
      icon: Receive,
      link: "",
    },
    {
      title: "Withdraw",
      icon: WithDraw,
      link: "",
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
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              paddingTop: "4rem",
              paddingLeft: "4px"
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
              &#x22;Top up, receive and withdraw money across borders seamlessly
              with just a click!&#x22;
            </Typography>
          </Box>
          <Grid
            container
            spacing={1}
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
                xs={3}
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                }}
                onClick={() => {
                  if (item.title === "Send") {
                    handleOpenModal(item.title); // Opens the Send modal
                  } else if (item.title === "Withdraw") {
                    setIsWithdrawModalOpen(true); // Opens the Withdraw modal
                  } else {
                    router.push(item.link); // Navigates to the link for other menu items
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
                    height: "80px",
                    borderRadius: "5px",
                    boxShadow: "0px 2px 10px rgba(0, 0, 0, 0.1)", // Adjust the box shadow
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
        </Box>
      </DefaultLayout>

      {/* <SendModal
      isOpen={isModalOpen}
      onClose={handleCloseModal}
      onSubmit={handleSend}
      modalTitle={modalTitle}
      number={number}
      setNumber={setNumber}
      Amount={Amount}
      setAmount={setAmount}
      ButtonTitle="Send"
      cancelText="Cancel"
    /> */}

      {/* <WIthdrawFiatModal
      isOpen={isWithdrawModalOpen}
      onClose={() => setIsWithdrawModalOpen(false)}
      onSubmit={handleWithdraw}
      modalTitle="Withdraw"
      amount={withdrawAmount}
      setAmount={setWithdrawAmount}
      ButtonTitle="Withdraw"
      cancelText="Cancel"
    /> */}
    </>
  );
};

export default Transfer;
