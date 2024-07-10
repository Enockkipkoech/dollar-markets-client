import React, { useState } from "react";
import {
  AdminBox,
  AdminIcon,
  AdminMenu,
  AdminMenuItem,
  AdminName,
  AdminRole,
  AdminTitles,
  MainLogo,
  SideBarContainer,
  SideBarWrapper,
  StyledBadge,
} from "@/styles/SideBar/SideBar-styles";
import Image from "next/image";
import { Avatar, Box } from "@mui/material";

interface MenuItem {
  name: string;
  icon: string;
}

const menuItems: MenuItem[] = [
  { name: "Dashboard", icon: "/svg/Dashboard.svg" },
  { name: "Strategies", icon: "/svg/Strategies.svg" },
  { name: "Vault", icon: "/svg/Vault.svg" },
  { name: "Notification", icon: "/svg/Notify.svg" },
  { name: "Settings", icon: "/svg/Setting.svg" },
];

const SideBar = () => {
  const [activeItem, setActiveItem] = useState<string>("Vault");

  return (
    <SideBarContainer>
      <SideBarWrapper>
        <MainLogo>
          <Image src="/svg/DollarLogo.svg" height={40} width={100} alt="" />
        </MainLogo>
        <AdminBox>
          <Box sx={{ display: "flex", gap: "1rem" }}>
            <StyledBadge
              overlap="circular"
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              variant="dot"
            >
              <Avatar alt="Remy Sharp" src="/Profile.png" />
            </StyledBadge>
            <AdminTitles>
              <AdminName>Kimuzi</AdminName>
              <AdminRole>Dollars App Admin</AdminRole>
            </AdminTitles>
          </Box>
          <Image src="/svg/Selector.svg" height={13} width={3} alt="" />
        </AdminBox>
        <AdminMenu>
          {menuItems.map((item) => (
            <AdminMenuItem
              key={item.name}
              isActive={item.name === activeItem}
              onClick={() => setActiveItem(item.name)}
            >
              <AdminIcon>
                <Image src={item.icon} height={16} width={16} alt="" />
              </AdminIcon>
              {item.name}
            </AdminMenuItem>
          ))}
        </AdminMenu>
      </SideBarWrapper>
    </SideBarContainer>
  );
};

export default SideBar;
