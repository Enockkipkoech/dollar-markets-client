import React from "react";
import HeadMetaData from "../headMetadata";
import { BottomNavbar } from "../navbar";
import { MainWrapper } from "@/styles/common-styles";
import { Box, Container } from "@mui/material";
import TopNavbar from "../navbar/topNavbar";
import { useRouter } from "next/router";
import { PWAContainer } from "@/styles/pwaHome.styles";

interface DefaultLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
  noPadding?: boolean;
}

const DefaultLayout: React.FC<DefaultLayoutProps> = ({
  children,
  pageTitle,
  noPadding = false,
}) => {
  const { pathname } = useRouter();
  const isIndex = pathname === "/";

  // Define paths that should not include the BottomNavbar
  const noBottomNavPaths = ["/about-us", "/privacy", "/policy"];
  const showBottomNav = !noBottomNavPaths.includes(pathname);

  return (
    <>
      <HeadMetaData pageTitle={pageTitle} />
      <Container maxWidth="xs" sx={{ padding: "0" }}>
        {<TopNavbar />}
        <MainWrapper>
          <PWAContainer noPadding={noPadding}>{children}</PWAContainer>
          {/*Bottom Spacer for all screens*/}
          <Box sx={{ width: "100%", height: "50px" }} />
        </MainWrapper>
        {showBottomNav && <BottomNavbar />}
      </Container>
    </>
  );
};

export default DefaultLayout;
