import {
  SearchContainer,
  SearchWrapper,
  SearchBox,
  SearchIconLeft,
  SearchBar,
  SearchIconRight,
  FeedCategoryTitle,
  TabContainer,
  TabButton
} from "@/styles/search-styles";
import { Box } from "@mui/material";
import React, { useState } from "react";
import SearchIcon from "../../../public/searchIcon.svg";
import SearchBarIcon from "../../../public/searchBarIcon.svg";
import Image from "next/image";
import FeedCard from "@/components/feedCard";

const Hackathon = ({ data }) => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleTabClick = (tab: React.SetStateAction<string>) => {
    setActiveTab(tab);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const filteredData = data.filter((item: any) =>
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const categoryFilteredData =
    activeTab === "All"
      ? filteredData
      : filteredData.filter((item: any) => item.category === activeTab);
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        flexDirection: "column",
        gap: "20px"
      }}
    >
      <SearchContainer style={{ marginTop: "20px" }}>
        <SearchWrapper sx={{ padding: "0px" }}>
          <SearchBox sx={{ padding: "4px 2px" }}>
            <SearchIconLeft
              as={Image}
              src={SearchIcon}
              alt="Search Icon Left"
              width={24}
              height={24}
            />
            <SearchBar
              placeholder="Search..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <SearchIconRight
              as={Image}
              src={SearchBarIcon}
              alt="Search Icon Right"
              width={24}
              height={24}
            />
          </SearchBox>
          <Box>
            <TabContainer>
              <TabButton
                active={activeTab === "All"}
                onClick={() => handleTabClick("All")}
              >
                All
              </TabButton>
              {["Web3", "Dapps", "Ai", "Web2"].map((tab) => (
                <TabButton
                  key={tab}
                  active={activeTab === tab}
                  onClick={() => handleTabClick(tab)}
                >
                  {tab}
                </TabButton>
              ))}
            </TabContainer>

            {/* <TabContent
              activeTab={activeTab}
              searchData={categoryFilteredData}
            /> */}
          </Box>
        </SearchWrapper>
      </SearchContainer>
      <FeedCard />
    </Box>
  );
};

export default Hackathon;
