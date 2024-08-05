import React, { useEffect, useState } from "react";
import { useTheme } from "@mui/material/styles";
import {
  BottomNavbarWrapper,
  IconAndTextWrapper,
  CurvedHome,
  CurvedHomeWrapper,
} from "@/styles/navbar-styles/navstyles";
import {
  ExploreIcon,
  FXDataIcon,
  GmcIcon,
  HomeIcon,
  MmcIcon,
} from "./iconsSvgs";
import { useRouter } from "next/router";
import Image from "next/image";

const BottomNavbar = () => {
  const theme = useTheme();

  const router = useRouter();
  const [activeItem, setActiveItem] = useState("home");
  const navItems = [
    { Icon: FXDataIcon, label: "Explore", link: "/news" },
    { Icon: GmcIcon, label: "Trade", link: "/grow-money" },
    { Icon: HomeIcon, label: "", link: "/" },
    { Icon: MmcIcon, label: "Earn", link: "/workOnline" },
    { Icon: ExploreIcon, label: "Feeds", link: "/feeds" },
  ];

  const handleItemClick = (label: string, link: string) => {
    setActiveItem(label);
    router.push(link);
  };

  // useEffect to check the active route and set the activeItem
  useEffect(() => {
    const path = router.pathname;
    const active = navItems.find((item) => item.link === path);
    if (active) {
      setActiveItem(active.label);
    } else if (path.startsWith("/")) {
      setActiveItem("home");
    } else if (path.startsWith("/landing")) {
      setActiveItem("FX Data");
    } else if (path.startsWith("/subscription")) {
      setActiveItem("FX Data");
    } else if (path.startsWith("/gmc")) {
      setActiveItem("Grow Money");
    } else if (path.startsWith("/feed")) {
      setActiveItem("Make Money");
    } else {
      setActiveItem("");
    }
  }, [router.pathname]);

  //smooth scroll to view
  useEffect(() => {
    if (router.asPath.includes("#")) {
      const id = router.asPath.split("#")[1];
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [router.asPath]);

  return (
    <BottomNavbarWrapper>
      {navItems.slice(0, 2).map((item, index) => (
        <IconAndTextWrapper
          key={index}
          onClick={() => handleItemClick(item.label, item.link)}
        >
          <item.Icon
            fillColor={
              item.label === activeItem
                ? theme.palette.secondary.main
                : theme.palette.primary.main
            }
          />
          <span className={activeItem === item.label ? "active" : ""}>
            {item.label}
          </span>
        </IconAndTextWrapper>
      ))}
      <CurvedHomeWrapper>
        <CurvedHome onClick={() => handleItemClick("Home", "/")}>
          <HomeIcon
            fillColor={
              "Home" === activeItem
                ? theme.palette.secondary.main
                : theme.palette.primary.main
            }
          />
        </CurvedHome>
      </CurvedHomeWrapper>
      {navItems.slice(3).map((item, index) => (
        <IconAndTextWrapper
          key={index}
          onClick={() => handleItemClick(item.label, item.link)}
        >
          <item.Icon
            fillColor={
              item.label === activeItem
                ? theme.palette.secondary.main
                : theme.palette.primary.main
            }
          />
          <span className={activeItem === item.label ? "active" : ""}>
            {item.label}
          </span>
        </IconAndTextWrapper>
      ))}
    </BottomNavbarWrapper>
  );
};


export default BottomNavbar;
