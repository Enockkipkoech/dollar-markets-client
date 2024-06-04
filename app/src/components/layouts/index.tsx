import React from "react";
import HeadMetaData from "../headMetadata";
import { BottomNavbar } from "../navbar";
import { MainWrapper } from "@/styles/common-styles";
import { Container } from "@mui/material";
import TopNavbar from "../navbar/topNavbar";
import { useRouter } from "next/router";
import { PWAContainer } from "@/styles/pwaHome.styles";

interface DefaultLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
}

const DefaultLayout: React.FC<DefaultLayoutProps> = ({
  children,
  pageTitle,
}) => {
  const { pathname } = useRouter();
  const isIndex = pathname === "/";

  // Define paths that should not include the BottomNavbar
  const noBottomNavPaths = ["/about-us", "/privacy", "/policy"];
  const showBottomNav = !noBottomNavPaths.includes(pathname);

  return (
    <>
      <HeadMetaData pageTitle={pageTitle} />
      {/* <TopNavbar /> */}
      {<TopNavbar />}

      <Container maxWidth="xs" sx={{ padding: "0" }}>
        <MainWrapper>
          <PWAContainer>{children}</PWAContainer>
        </MainWrapper>
      </Container>
      {showBottomNav && <BottomNavbar />}
    </>
  );
};

export default DefaultLayout;
