import React, { useState } from "react";
import { Box, styled } from "@mui/material";
import SideBar from "./SideBar";
import TopNavBar from "./TopNavBar";
import BottomNavBar from "./BottomNavBar";
import TradingCards from "../copyTrading/TradingCards";
import Shillers from "../copyTrading/Shillers";
import { Withdraw } from "../withdraw/withdraw";

interface VaultLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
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

const ContentArea = styled(Box)(() => ({
  flexGrow: 1,
  overflowY: "hidden",
  padding: "4rem",
  width: "100%",
  flexBasis: "0",
  flexShrink: "0",
  height: "100%",
}));

const DefaultLayout: React.FC<VaultLayoutProps> = ({ pageTitle }) => {
  const [selectedMenuItem, setSelectedMenuItem] = useState<string>("Dashboard");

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
      case "Copy Trading":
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
            <Shillers />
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
    }
  };

  return (
    <LayoutContainer>
      <SideBar onMenuItemClick={setSelectedMenuItem} />
      <MainContent>
        <TopNavBar />
        <ContentArea>{renderContent()}</ContentArea>
        <BottomNavBar />
      </MainContent>
    </LayoutContainer>
  );
};

export default DefaultLayout;
