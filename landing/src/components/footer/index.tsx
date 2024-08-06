/* eslint-disable @next/next/no-img-element */
import React, { forwardRef } from "react";import {
  FooterContainer,
  FooterGrid,
  FooterGrid2,
  FooterPages,
  WebCard,
} from "./styles";
import { Box, IconButton } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

const Footer = forwardRef((props, ref) => {
  return (
    <FooterContainer ref={ref}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <img src="/logo1.svg" alt="logo" />
      </Box>
      <br />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          gap: "12px",
        }}
      >
        <h1>Africa&apos;s First Mega App</h1>
        <WebCard>Powered By Web3</WebCard>
      </Box>
      <FooterPages>
        <FooterGrid>
          <Link href="/about-us">
            <h2>About</h2>
          </Link>
          <Link href="/about-us">
            <Image src="/RA.svg" alt="arrow" width={9.33} height={9.55} />
          </Link>
        </FooterGrid>
        <FooterGrid>
          <Link href="https://api.whatsapp.com/send?phone=254103828407">
          <h2>Support</h2>
          </Link>
          <Link href="https://api.whatsapp.com/send?phone=254103828407">
          <Image src="/RA.svg" alt="arrow" width={9.33} height={9.55} />
          </Link>
        </FooterGrid>
        <FooterGrid>
          <Link href="https://app.dollarapp.me/gmc/select">
          <h2>Our Products</h2>
          </Link>
          <Link href="https://app.dollarapp.me/gmc/select">
          <Image src="/RA.svg" alt="arrow" width={9.33} height={9.55} />
          </Link>
        </FooterGrid>
      </FooterPages>
      <Box className="socials">
        <Link href="https://x.com/dollarapp260">
        <IconButton>
          <Box className="socials__icons">
            <img src="/twitter.svg" alt="twitter" />
          </Box>
        </IconButton>
        </Link>
        <Link href="https://t.me/+9cETVWMPMHc5OGI0">
        <IconButton>
          <Box className="socials__icons">
            <img src="/telegram.svg" alt="twitter" />
          </Box>
        </IconButton>
        </Link>
        <Link href="https://api.whatsapp.com/send?phone=254103828407">
        <IconButton>
          <Box className="socials__icons">
            <img src="/whatsapp.svg" alt="twitter" />
          </Box>
        </IconButton>
        </Link>
      </Box>
      <FooterGrid2>
        <h1>© 2024 Dollar App</h1>
        <Link href="/privacy">
        <h1>Privacy</h1>
        </Link>
        <Link href="/policy">
        <h1>Cookies</h1>
        </Link>
        <Link href="/terms">
        <h1>Terms</h1>
        </Link>
      </FooterGrid2>
    </FooterContainer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
