/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";
import { NavbarLogo, OpenButton, SharedNavWrapper } from "./styles";
import { Box } from "@mui/material";

const LaunchComponent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const componentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
      if (componentRef.current) {
        componentRef.current.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <SharedNavWrapper
    ref={componentRef}
      sx={{
        paddingBottom: "1px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <NavbarLogo>
        <img src="/logo.svg" alt="logo" />
        <Box className="text-box">
          <h1>DollarsApp</h1>
          <span>.me</span>
        </Box>
      </NavbarLogo>
      <OpenButton href="https://app.dollarapp.me/?action=login">
        Open
      </OpenButton>
    </SharedNavWrapper>
  );
};

export default LaunchComponent;
