import React, { useContext, useEffect, useState } from "react";
import Image from "next/image";
import { Box, Typography, styled, Button } from "@mui/material";
import {
  LockStyleTopWrapper,
  ManagePassword,
  PasswordInputWrapper,
  Wrapper,
} from "@/styles/manage-password/style";
import HeadMetaData from "../headMetadata";
import { InstalledWrapperContext } from "../hooks/useInstallWrapper";

const OpenButton = styled(Button)(() => ({
  textTransform: "none",
  fontSize: "14px",
  fontWeight: "400",
  color: "#000",
  fontFamily: "DM Sans",
  borderRadius: "16px",
  width: "72px",
  background: "#D6FC3E",

  ":hover": {
    background: "#D6FC3E",
    color: "#000",
  },
}));

interface Props {
  installPrompt: () => void;
}

export default function AllowInstallPwaWrapper({ installPrompt }: Props) {
  return (
    <>
      <HeadMetaData />
      <Wrapper>
        <ManagePassword>
          <LockStyleTopWrapper>
            <Image width={150} height={50} src="/logo1.svg" alt="lock" />
            <Typography variant="body1">
              Africa&apos;s Super App for Growing and Making Money
            </Typography>
          </LockStyleTopWrapper>
          <Box
            sx={{
              display: "flex",
              zIndex: 999,
              flexDirection: "column",
              gap: "15px",
            }}
          >
            <OpenButton
              onClick={() => {
                installPrompt();
              }}
            >
              Install
            </OpenButton>
          </Box>
        </ManagePassword>
      </Wrapper>
    </>
  );
}
