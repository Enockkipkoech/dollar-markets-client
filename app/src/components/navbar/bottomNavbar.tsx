import React, { useEffect, useState } from "react";
import { useTheme } from "@mui/material/styles";
import {
  BottomNavbarWrapper,
  IconAndTextWrapper,
} from "@/styles/navbar-styles/navstyles";
import {
  ExploreIcon,
  FXDataIcon,
  GmcIcon,
  HomeIcon,
  MmcIcon,
} from "./iconsSvgs";
import { useRouter } from "next/router";

const BottomNavbar = () => {
  const theme = useTheme();

  const router = useRouter();
  const [activeItem, setActiveItem] = useState("home");
  const navItems = [
    { Icon: FXDataIcon, label: "FX Data", link: "/landing/singleProduct" },
    { Icon: GmcIcon, label: "Grow Money", link: "/grow-money" },
    { Icon: HomeIcon, label: "Home", link: "/" },
    { Icon: MmcIcon, label: "Make Money", link: "/workOnline" },
    { Icon: ExploreIcon, label: "Explore", link: "/news" },
  ];

  const handleItemClick = (label: string) => {
    setActiveItem(label);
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
      {navItems.map((item, index) => (
        <IconAndTextWrapper
          key={index}
          onClick={() => {
            handleItemClick(item.label);
            router.push(item.link);
          }}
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
