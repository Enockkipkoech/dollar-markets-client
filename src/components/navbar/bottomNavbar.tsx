import React, { useState } from "react";
import { BottomNavbarWrapper, IconAndTextWrapper } from "@/styles/navstyles";
import {
  DiscoverIcon,
  EarnIcon,
  HomeIcon,
  SocialsIcon,
  WalletIcon,
} from "./iconsSvgs";
import { useRouter } from "next/router";

const BottomNavbar = () => {
  const router = useRouter();
  const [activeItem, setActiveItem] = useState("Wallet");
  const navItems = [
    { Icon: HomeIcon, label: "Home", link:"/" },
    { Icon: EarnIcon, label: "Earn", link:"/amount" },
    { Icon: WalletIcon, label: "Crypto", link:"/configure" },
    { Icon: DiscoverIcon, label: "Discover", link:"/instant-pay" },
    // { Icon: SocialsIcon, label: "Social" , link:"/earn"},
  ];

  const handleItemClick = (label: string) => {
    setActiveItem(label);
  };

  return (
    <BottomNavbarWrapper>
      {navItems.map((item, index) => (
        <IconAndTextWrapper
          key={index}
          onClick={() => {
            handleItemClick(item.label)
            // router.push(item.link)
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
