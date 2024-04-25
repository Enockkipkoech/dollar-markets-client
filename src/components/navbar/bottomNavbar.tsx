import React, { useState } from "react";
import { BottomNavbarWrapper, IconAndTextWrapper } from "@/styles/navstyles";
import {
  DiscoverIcon,
  EarnIcon,
  HomeIcon,
  SocialsIcon,
  WalletIcon,
} from "./iconsSvgs";

const BottomNavbar = () => {
  const [activeItem, setActiveItem] = useState("Wallet");
  const navItems = [
    { Icon: HomeIcon, label: "Home" },
    { Icon: EarnIcon, label: "Earn" },
    { Icon: WalletIcon, label: "Wallet" },
    { Icon: DiscoverIcon, label: "Discover" },
    { Icon: SocialsIcon, label: "Social" },
  ];

  const handleItemClick = (label: string) => {
    setActiveItem(label);
    //
  };

  return (
    <BottomNavbarWrapper>
      {navItems.map((item, index) => (
        <IconAndTextWrapper
          key={index}
          onClick={() => handleItemClick(item.label)}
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
