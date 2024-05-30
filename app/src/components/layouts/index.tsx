import React from "react";
import HeadMetaData from "../headMetadata";
import { BottomNavbar } from "../navbar";
import { MainWrapper } from "@/styles/common-styles";
import { Container } from "@mui/material";
import TopNavbar from "../navbar/topNavbar";
import { useRouter } from "next/router";

interface DefaultLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
}

const DefaultLayout: React.FC<DefaultLayoutProps> = ({
  children,
  pageTitle
}) => {
  const { pathname } = useRouter();
  const isIndex = ["/", "/subscription"];
  const showTopNav = !isIndex.includes(pathname);

  // Define paths that should not include the BottomNavbar
  const noBottomNavPaths = ["/about-us", "/privacy", "/policy"];
  const showBottomNav = !noBottomNavPaths.includes(pathname);

  return (
    <>
      <HeadMetaData pageTitle={pageTitle} />
      {/* <TopNavbar /> */}
      {isIndex ? null : <TopNavbar />}

      <Container maxWidth="xs" sx={{ padding: "0" }}>
        <MainWrapper>{children}</MainWrapper>
      </Container>
      {showBottomNav && <BottomNavbar />}
    </>
  );
};

export default DefaultLayout;
