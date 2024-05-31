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
  TabContainer
} from "@/styles/search-styles";
import SearchIcon from "../../../public/searchIcon.svg";
import SearchBarIcon from "../../../public/searchBarIcon.svg";
import Image from "next/image";
import { Box } from "@mui/material";
import { Communitycard, RowFlex } from "@/styles/feeds-styles";
import CommonCard, { Container, FlexRow } from "../mmcCard/CommonCard";

const TabContent = ({ activeTab, searchData }) => {
  const categories = ["Software Dev", "Bootcamps", "Communities"];
  const filteredData =
    activeTab === "All"
      ? searchData
      : searchData.filter((item) => item.category === activeTab);

  const renderCategoryContent = (category, data) => {
    switch (category) {
      case "Software Dev":
      case "Bootcamps":
        return data.map((item) => (
          <CommonCard
            key={item.name}
            backgroundImage={item.backgroundImage}
            mainText={item.mainText}
            meetupText={item.meetupText}
            image={item.image}
            attendance={item.attendance}
            attendanceText={item.attendanceText}
            icon={item.icon}
          />
        ));
      case "Communities":
        return data.map((item, index) => (
          <Communitycard background={item.backgroundImage} key={index}>
            <span className="sub-text">{item.subscribers}K+</span>
            <span className="writers-text">{item.writers}</span>
            <FlexRow>
              <img
                src={item.icon}
                alt="img"
                style={{ width: "11px", height: "10px" }}
              />
              <span className="writers-text">{item.members}</span>
            </FlexRow>
          </Communitycard>
        ));
      default:
        return null;
    }
  };

  return (
    <Box>
      {activeTab === "All" ? (
        categories.map((category) => {
          const categoryData = filteredData.filter(
            (item: any) => item.category === category
          );
          return (
            <Box key={category}>
              <RowFlex>
                <span className="heading">{category}</span>
                <span className="see-text">See All</span>
              </RowFlex>
              <Container>
                {renderCategoryContent(category, categoryData)}
              </Container>
            </Box>
          );
        })
      ) : (
        <Box>
          <RowFlex>
            <span className="heading">{activeTab}</span>
            <span className="see-text">See All</span>
          </RowFlex>
          <Container>
            {renderCategoryContent(activeTab, filteredData)}
          </Container>
        </Box>
      )}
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
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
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
            {["Software Dev", "Design", "Communities", "Bootcamps"].map(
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
