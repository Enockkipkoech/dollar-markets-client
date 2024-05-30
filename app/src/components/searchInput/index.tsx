import React, { useState } from "react";
import {
  FeedCategoryTitle,
  SearchBar,
  SearchContainer,
  SearchIconLeft,
  SearchIconRight,
  SearchWrapper,
  SearchBox,
  TabButton,
  ContentBox,
  TabContainer,
} from "@/styles/search-styles";
import SearchIcon from "../../../public/searchIcon.svg";
import SearchBarIcon from "../../../public/searchBarIcon.svg";
import Image from "next/image";
import { Box, ButtonProps, TextField } from "@mui/material";

interface TabButtonProps extends ButtonProps {
  active?: boolean;
}

const TabContent = ({ activeTab, searchData }) => {
  const filteredData =
    activeTab === "All"
      ? searchData
      : searchData.filter((item) => item.category === activeTab);

  return (
    <Box>
      {filteredData.map((item) => (
        <ContentBox key={item.id}>{item.name}</ContentBox>
      ))}
    </Box>
  );
};

const SearchInput = ({ data }) => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SearchContainer>
      <SearchWrapper>
        <SearchBox>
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
          <FeedCategoryTitle>Browse Categories</FeedCategoryTitle>
          <TabContainer>
            <TabButton
              active={activeTab === "All"}
              onClick={() => handleTabClick("All")}
            >
              All
            </TabButton>
            {["Software Dev", "Design", "Digital Marketing", "Communities"].map(
              (tab) => (
                <TabButton
                  key={tab}
                  active={activeTab === tab}
                  onClick={() => handleTabClick(tab)}
                >
                  {tab}
                </TabButton>
              )
            )}
          </TabContainer>
          <TabContent activeTab={activeTab} searchData={filteredData} />
        </Box>
      </SearchWrapper>
    </SearchContainer>
  );
};

export default SearchInput;
