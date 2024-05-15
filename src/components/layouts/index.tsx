import React from "react";
import HeadMetaData from "../headMetadata";
import { BottomNavbar, LandingNav } from "../navbar";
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
  const isIndex = pathname === "/";
  return (
    <>
      <HeadMetaData pageTitle={pageTitle} />
      <TopNavbar />
      {/* {isIndex ? <LandingNav /> : <TopNavbar />} */}

      <Container maxWidth="xs" sx={{ padding: "0" }}>
        <MainWrapper>{children}</MainWrapper>
      </Container>
      {isIndex ? null : <BottomNavbar />}
    </>
  );
};

export default DefaultLayout;
