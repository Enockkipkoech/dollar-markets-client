/* eslint-disable @next/next/no-img-element */
import React, { forwardRef, useEffect, useRef } from "react";
import {
  FooterContainer,
  FooterGrid,
  FooterGrid2,
  FooterPages,
  WebCard,
} from "./styles";
import { Box, IconButton } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";

const Footer = forwardRef((props, ref) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  // DON'T DELETE THIS CODE
  // useEffect(() => {
  //   const playAudio = async () => {
  //     try {
  //       if (audioRef.current) {
  //         await audioRef.current.play();
  //       }
  //     } catch (error) {
  //       console.error("Autoplay blocked or failed:", error);
  //     }
  //   };

  //   playAudio();
  // }, []);

  const scrollToTop = () => {
    document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <FooterContainer ref={ref}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            // width: "100%"
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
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
            <h1>Your First Mega app</h1>
            <WebCard>Powered By Web3</WebCard>
          </Box>
        </Box>
        <Box>
          <FooterPages>
            <FooterGrid>
              <Link href="/about-us">
                <h2>About</h2>
              </Link>
              <Link href="/about-us">
                <Image src="/UR.svg" alt="arrow" width={9.33} height={9.55} />
              </Link>
            </FooterGrid>
            <FooterGrid>
              <Link href="mailto:dollarapp99@gmail.com">
                <h2>Support</h2>
              </Link>
              <Link href="mailto:dollarapp99@gmail.com">
                <Image src="/UR.svg" alt="arrow" width={9.33} height={9.55} />
              </Link>
            </FooterGrid>
            <FooterGrid>
              <Link href="/our-products">
                <h2>Our Products</h2>
              </Link>
              <Link href="/our-products">
                <Image src="/UR.svg" alt="arrow" width={9.33} height={9.55} />
              </Link>
            </FooterGrid>
          </FooterPages>
        </Box>
      </Box>

      <Box className="socials">
        <Box>
          <Link href="https://x.com/dollars_App" target="_blank">
            <IconButton>
              <Box className="socials__icons">
                <img src="/twitter.svg" alt="twitter" />
              </Box>
            </IconButton>
          </Link>
          <Link href="http://t.me/dollars_app" target="_blank">
            <IconButton>
              <Box className="socials__icons">
                <img src="/telegram.svg" alt="twitter" />
              </Box>
            </IconButton>
          </Link>
          <Link
            href="https://api.whatsapp.com/send?phone=254746056785"
            target="_blank"
          >
            <IconButton>
              <Box className="socials__icons">
                <img src="/whatsapp.svg" alt="twitter" />
              </Box>
            </IconButton>
          </Link>
        </Box>

        {/* Scroll to Top Button */}
        <IconButton
          onClick={scrollToTop}
          className="ripple-button"
          sx={{
            position: "fixed",
            bottom: 16,
            right: 16,
            width: 50,
            height: 50,
            "&:hover": {
              backgroundColor: "transparent",
            },
          }}
        >
          <ArrowUpwardIcon sx={{ color: "#D6FC3E", height: "20px" }} />
        </IconButton>
      </Box>

      {/* Background Music */}
      <audio ref={audioRef} loop>
        <source src="/perfect-beauty.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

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

Footer.displayName = "Footer";

export default Footer;
