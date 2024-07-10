import React from "react";
import { Box, styled } from "@mui/material";
import SideBar from "./SideBar";
import TopNavBar from "./TopNavBar";
import BottomNavBar from "./BottomNavBar";

interface VaultLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
}

const LayoutContainer = styled(Box)(() => ({
  display: "flex",
  height: "100vh",
}));

const MainContent = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  flexGrow: 1,
  overflow: "hidden",
}));

const ContentArea = styled(Box)(() => ({
  flexGrow: 1,
  overflowY: "auto",
}));

const DefaultLayout: React.FC<VaultLayoutProps> = ({ children, pageTitle }) => {
  return (
    <LayoutContainer>
      <SideBar />
      <MainContent>
        <TopNavBar />
        <ContentArea>{children}</ContentArea>
        <BottomNavBar />
      </MainContent>
    </LayoutContainer>
  );
};

export default DefaultLayout;
