import React from "react";
import HeadMetaData from "../headMetadata";
import { BottomNavbar } from "../navbar";
import { MainWrapper } from "@/styles/common-styles";
import { Container } from "@mui/material";

interface DefaultLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
}

const DefaultLayout: React.FC<DefaultLayoutProps> = ({
  children,
  pageTitle,
}) => {
  return (
    <>
      <Container maxWidth="xs" sx={{ padding: "0" }}>
        <HeadMetaData pageTitle={pageTitle} />
        <MainWrapper>{children}</MainWrapper>
      </Container>
      
      <BottomNavbar />
    </>
  );
};

export default DefaultLayout;
