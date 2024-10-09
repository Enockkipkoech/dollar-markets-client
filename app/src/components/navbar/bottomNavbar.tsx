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

const BottomNavbar = () => {
  const theme = useTheme();
  const router = useRouter();

  const [activeItem, setActiveItem] = useState("Home");

  const navItems = [
    { Icon: FXDataIcon, label: "Explore", link: "/news/home" },
    { Icon: GmcIcon, label: "Trade", link: "/grow-money" },
    { Icon: HomeIcon, label: "Home", link: "/" },
    { Icon: MmcIcon, label: "Earn", link: "/Earn" },
    { Icon: ExploreIcon, label: "Feeds", link: "/feeds" },
  ];

  const handleItemClick = (label: string, link: string) => {
    setActiveItem(label);
    router.push(link);
  };

  useEffect(() => {
    const currentPath = router.pathname.toLowerCase();

    // Find the corresponding nav item based on the current path
    const activeNavItem = navItems.find((item) => {
      if (item.link === "/") return currentPath === "/";
      return currentPath.startsWith(item.link.toLowerCase());
    });

    if (activeNavItem) {
      setActiveItem(activeNavItem.label);
    } else {
      setActiveItem(""); // Default case if no match found
    }
  }, [router.pathname]);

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
