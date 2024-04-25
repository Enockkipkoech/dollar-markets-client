import React from "react";
import HeadMetaData from "../headMetadata";
import { BottomNavbar } from "../navbar";
import { MainWrapper } from "@/styles/common-styles";

interface DefaultLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
  renderBottomNavbar?: boolean;
}

const DefaultLayout: React.FC<DefaultLayoutProps> = ({
  children,
  pageTitle,
  renderBottomNavbar = true, //render bottom navbar by default
}) => {
  return (
    <>
      <HeadMetaData pageTitle={pageTitle} />
      <MainWrapper>{children}</MainWrapper>
      {renderBottomNavbar && <BottomNavbar />}
    </>
  );
};

export default DefaultLayout;
