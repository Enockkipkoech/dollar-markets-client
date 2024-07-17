import React, { useState } from "react";
import { Box, Button, Modal, styled, Typography } from "@mui/material";
import SideBar from "./SideBar";
import TopNavBar from "./TopNavBar";
import BottomNavBar from "./BottomNavBar";
import TradingCards from "../copyTrading/TradingCards";
import Shillers from "../copyTrading/Shillers";
import { Withdraw } from "../withdraw/withdraw";
import IP2P from "../ip2p/IP2P";
import ComingSoon from "../comingSoon/ComingSoon";
import { ConnectBtn } from "@/styles/TopNavBar/TopNav-styles";
import Image from "next/image";
import { useAccount } from "wagmi";

interface VaultLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
}

interface WalletConnectModalProps {
  open: boolean;
  onClose: () => void;
  onConnect: () => void;
}

const LayoutContainer = styled(Box)(() => ({
  display: "flex",
  height: "100vh",
  background: "#131316",
}));

const MainContent = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  flexGrow: 1,
  overflow: "hidden",
}));

const ContentArea = styled(Box)<{ isBlurred: boolean }>(({ isBlurred }) => ({
  flexGrow: 1,
  overflowY: "hidden",
  padding: "3rem",
  width: "100%",
  flexBasis: "0",
  flexShrink: "0",
  height: "100%",
  transition: "filter 0.3s ease",
  // filter: isBlurred ? "blur(5px)" : "none",
}));

export const WalletConnectModal: React.FC<WalletConnectModalProps> = ({
  open,
  onClose,
  onConnect,
}) => (
  <Modal
    open={open}
    onClose={onClose}
    aria-labelledby="wallet-connect-modal-title"
    aria-describedby="wallet-connect-modal-description"
  >
    <Box
      sx={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        maxWidth: 450,
        width: "100%",
        height: "231px",
        bgcolor: "#1C1C21",
        borderRadius: "12px",
        boxShadow: 24,
        p: 4,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "1rem",
      }}
    >
      <Typography
        id="wallet-connect-modal-title"
        variant="h6"
        component="h2"
        sx={{
          color: "#fff",
          fontFamily: "DM Sans",
          fontWeight: 400,
          fontSize: "1rem",
        }}
      >
        Connect Wallet
      </Typography>
      <Typography
        id="wallet-connect-modal-description"
        sx={{
          // mt: 2,
          color: "#575B66",
          fontFamily: "DM Sans",
          fontWeight: 400,
          fontSize: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        Join Africa’s first Super App for Making & Growing Money
      </Typography>
      <ConnectBtn onClick={onConnect}>
        Connect Wallet
        <Image src="/svg/Wallet.svg" height={15} width={15} alt="wallet" />
      </ConnectBtn>
    </Box>
  </Modal>
);

const DefaultLayout: React.FC<VaultLayoutProps> = ({ pageTitle }) => {
  const [selectedMenuItem, setSelectedMenuItem] =
    useState<string>("Copy Trading");
  const [isWalletConnected, setIsWalletConnected] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(true);

  const handleConnectWallet = () => {
    setIsWalletConnected(true);
    setIsModalOpen(false);
  };

  const handleModalClose = () => {
    if (!isWalletConnected) {
      setIsModalOpen(false); // Close modal only if wallet is not connected
    }
  };

  const {
    address,
    isConnected,
    isConnecting,
    addresses,
    chain,
    chainId,
    status,
  } = useAccount();

  const renderContent = () => {
    switch (selectedMenuItem) {
      case "Dashboard":
        return (
          <Box sx={{ color: "#fff" }}>
            <Box
              sx={{
                color: "#fff",
                display: "flex",
                flexDirection: "column",
                gap: "3rem",
              }}
            >
              Dashboard Content
            </Box>
          </Box>
        );
      case "Strategies":
        return <Box sx={{ color: "#fff" }}>Strategies Content</Box>;
      // case "Dashboard":
      //   return (
      //     <Box sx={{ color: "#fff" }}>
      //       <ComingSoon />
      //     </Box>
      //   );
      // case "Strategies":
      //   return <Box sx={{ color: "#fff" }}>Strategies Content</Box>;
      case "Copy Trading":
        return (
          <Box
            sx={{
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              gap: "3rem",
              height: "100%",
              overflow: "auto",
              scrollbarWidth: "thin",
              scrollbarColor: "#232329",
              "&::-webkit-scrollbar": {
                width: "0",
                backgroundColor: "#2C2E33",
                borderRadius: "4px",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#232329",
                borderRadius: "3px",
                "&:hover": {
                  backgroundColor: "#81C784",
                },
              },
            }}
          >
            <TradingCards />
            <Shillers />
          </Box>
        );
      // case "Notifications":
      //   return <Box sx={{ color: "#fff" }}>Notifications Content</Box>;
      case "iP2P":
        return (
          <Box
            sx={{
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              gap: "3rem",
            }}
          >
            <TradingCards />
            <IP2P />
          </Box>
        );
      case "Notifications":
        return <Box sx={{ color: "#fff" }}>Notifications Content</Box>;
      case "iP2P":
        return <Box sx={{ color: "#fff" }}>iP2P Content</Box>;

      case "Withdraw":
        return (
          <Box sx={{ color: "#fff" }}>
            <Box
              sx={{
                color: "#fff",
                display: "flex",
                flexDirection: "column",
                gap: "3rem",
              }}
            >
              <Withdraw />
            </Box>
          </Box>
        );
      case "Settings":
        return <Box sx={{ color: "#fff" }}>Settings Content</Box>;
      default:
        return <Box sx={{ color: "#fff" }}>Default Content</Box>;
      // case "Settings":
      //   return <Box sx={{ color: "#fff" }}>Settings Content</Box>;
      // default:
      //   return <Box sx={{ color: "#fff" }}>Default Content</Box>;
    }
  };

  return (
    <LayoutContainer>
      <SideBar onMenuItemClick={setSelectedMenuItem} />
      <MainContent>
        <TopNavBar />
        <ContentArea isBlurred={!isConnected}>{renderContent()}</ContentArea>
        <BottomNavBar />
      </MainContent>
      <WalletConnectModal
        open={isModalOpen && !isConnected}
        onClose={() => setIsModalOpen(false)}
        onConnect={handleConnectWallet}
      />
    </LayoutContainer>
  );
};

export default DefaultLayout;
