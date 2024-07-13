import React from 'react';
import { Box, styled } from '@mui/material';
import Image from 'next/image';
import { ConnectButton } from '@rainbow-me/rainbowkit';

const ConnectBtn = styled(Box)(() => ({
  borderRadius: "4px",
  background: "#D6FC3E",
  padding: "0 4px",
  fontFamily: "DM Sans",
  width: "162px",
  height: "36px",
  color: "#000",
  fontSize: "15px",
  fontWeight: 400,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "5px",
  cursor: "pointer",
}));

const CustomConnectButton = () => {
  return (
    <ConnectButton.Custom>
      {({ account, chain, openAccountModal, openChainModal, openConnectModal, mounted }) => {
        const ready = mounted && account && chain;
        const connected = ready && account;

        return (
          <ConnectBtn onClick={connected ? openAccountModal : openConnectModal}>
            <Image src="/svg/Wallet.svg" height={15} width={15} alt="wallet" />
            {connected ? (
              <>
                {account.displayName}
              </>
            ) : (
              'Connect Wallet'
            )}
          </ConnectBtn>
        );
      }}
    </ConnectButton.Custom>
  );
};

export default CustomConnectButton;
