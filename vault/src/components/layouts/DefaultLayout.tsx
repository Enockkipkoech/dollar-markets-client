import React, { useEffect, useState } from "react";
import { Box, Button, Modal, styled, Typography } from "@mui/material";
import SideBar from "./SideBar";
import TopNavBar from "./TopNavBar";
import BottomNavBar from "./BottomNavBar";
import TradingCards from "../copyTrading/TradingCards";
import Shillers from "../copyTrading/Shillers";
import { Withdraw } from "../withdraw/withdraw";
import IP2P from "../ip2p/IP2P";
import ComingSoon from "../comingSoon/ComingSoon";
import { ConnectBox } from "@/styles/TopNavBar/TopNav-styles";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import SettingsIndex from "../settings/Settings";
import WithdrawIndex from "../withdraw-v2/Index";
import IP2PEqam from "../i2p2Eqam/IP2PEqam";
import IP2PEqamOverview from "../i2p2Eqam/IP2PEqamOverview";

interface VaultLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
}

interface WalletConnectModalProps {
  open: boolean;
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

const ContentArea = styled(Box)<{ isblurred: boolean }>(({ isblurred }) => ({
  flexGrow: 1,
  overflowY: "hidden",
  padding: "3rem",
  width: "100%",
  flexBasis: "0",
  flexShrink: "0",
  height: "100%",
  transition: "filter 0.3s ease",
  // filter: isblurred ? "blur(5px)" : "none",
}));

export const WalletConnectModal: React.FC<WalletConnectModalProps> = ({
  open,
}) => {
  useEffect(() => {
    const appRoot = document.getElementById("app-root");
    if (appRoot) {
      if (open) {
        appRoot.style.filter = "blur(8px)";
        appRoot.style.pointerEvents = "none"; // Optional: prevents interaction with blurred content
      } else {
        appRoot.style.filter = "";
        appRoot.style.pointerEvents = "";
      }
    }
  }, [open]);
  return (
    <Modal
      open={open}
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

        <ConnectBox>
          <ConnectButton
            label="Connect Wallet"
            accountStatus={{
              smallScreen: "avatar",
              largeScreen: "full",
            }}
            chainStatus="icon"
            showBalance={true}
          />
        </ConnectBox>
      </Box>
    </Modal>
  );
};

const DefaultLayout: React.FC<VaultLayoutProps> = ({ pageTitle }) => {
  const [selectedMenuItem, setSelectedMenuItem] =
    useState<string>("Copy Trading");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(true);
  const { isConnected } = useAccount();

  const renderContent = () => {
    switch (selectedMenuItem) {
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
      case "Withdraw":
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
            <WithdrawIndex />
          </Box>
        );
      case "Settings":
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
            <SettingsIndex />
          </Box>
        );

      case "iP2P EQAM": {
        return (
          <Box
            sx={{
              color: "#fff",
              display: "flex",
              flexDirection: "column",
              gap: "3rem",
            }}
          >
            <IP2PEqamOverview />
            <IP2PEqam />
          </Box>
        );
      }
    }
  };

  return (
    <LayoutContainer>
      <SideBar onMenuItemClick={setSelectedMenuItem} />
      <MainContent>
        <TopNavBar />
        <ContentArea isblurred={!isConnected}>{renderContent()}</ContentArea>
        <BottomNavBar />
      </MainContent>
      <WalletConnectModal open={isModalOpen && !isConnected} />
    </LayoutContainer>
  );
};

export default DefaultLayout;
