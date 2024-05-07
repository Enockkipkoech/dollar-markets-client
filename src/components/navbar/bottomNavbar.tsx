import React, { useEffect, useState } from "react";
import {
  BottomNavbarWrapper,
  IconAndTextWrapper,
} from "@/styles/navbar-styles/navstyles";
import {
  ExploreIcon,
  EarnIcon,
  HomeIcon,
  SocialsIcon,
  WalletIcon,
} from "./iconsSvgs";
import { useRouter } from "next/router";

const BottomNavbar = () => {
  const router = useRouter();
  const [activeItem, setActiveItem] = useState("FX Data");
  const navItems = [
    { Icon: HomeIcon, label: "FX Data", link: "/" },
    { Icon: EarnIcon, label: "Earn", link: "/amount" },
    { Icon: WalletIcon, label: "Crypto", link: "/copytrading/super" },
    { Icon: ExploreIcon, label: "Explore", link: "/Content/save" },
  ];

  const handleItemClick = (label: string) => {
    setActiveItem(label);
  };

  //useEffect to check the active route and set the activeItem
  useEffect(() => {
    const path = router.pathname;
    const active = navItems.find((item) => item.link === path);
    if (active) {
      setActiveItem(active.label);
    } else if (path.startsWith("/copytrading")) {
      setActiveItem("Crypto");
    } else if (path.startsWith("/Content")) {
      setActiveItem("Explore");
    } else {
      setActiveItem("");
    }
  }, [activeItem, router]);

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
          <item.Icon fillColor={item.label === activeItem ? "#0063F5" : ""} />
          <span className={activeItem === item.label ? "active" : ""}>
            {item.label}
          </span>
        </IconAndTextWrapper>
      ))}
    </BottomNavbarWrapper>
  );
};

export default BottomNavbar;
