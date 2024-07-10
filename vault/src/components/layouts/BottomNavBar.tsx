import React from "react";
import {
  BottomNavbarContainer,
  BottomText,
} from "@/styles/BottomNavBar/BottomBar-styles";

const BottomNavBar = () => {
  return (
    <BottomNavbarContainer>
      <BottomText>
        Copyright&#xa0;&#x40;&#xa0;{new Date().getFullYear()}&#xa0;{" "}
        <span style={{ color: "#D6FC3E" }}>Dollar App</span>&#xa0;&#xa0;All
        rights reserved
      </BottomText>
    </BottomNavbarContainer>
  );
};

export default BottomNavBar;
