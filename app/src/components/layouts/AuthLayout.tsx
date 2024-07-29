import React from "react";
import HeadMetaData from "../headMetadata";
import { AuthWrapper } from "@/styles/common-styles";
import { Container } from "@mui/material";
import { PWAContainer } from "@/styles/pwaHome.styles";

interface AuthLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
  noPadding?: boolean;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  pageTitle,
  noPadding = false,
}) => {

  return (
    <>
      <HeadMetaData pageTitle={pageTitle} />
      <Container maxWidth="xs" sx={{ padding: "0" }}>
        <AuthWrapper>
          <PWAContainer noPadding={noPadding}>{children}</PWAContainer>
        </AuthWrapper>
      </Container>
    </>
  );
};

export default AuthLayout;
