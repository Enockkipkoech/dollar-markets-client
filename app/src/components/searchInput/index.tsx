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
  TabContainer,
} from "@/styles/search-styles";
import SearchIcon from "../../../public/searchIcon.svg";
import SearchBarIcon from "../../../public/searchBarIcon.svg";
import Image from "next/image";
import { Box } from "@mui/material";
import { Communitycard, RowFlex } from "@/styles/feeds-styles";
import CommonCard, { Container, FlexRow } from "../mmcCard/CommonCard";
import FeedCard from "../feedCard";
import Link from "next/link";

export interface CommonCardProps {
  backgroundImage: string;
  mainText: string;
  meetupText: string;
  image: string;
  attendance: number;
  attendanceText: string;
  icon: string;
}
export interface CommunityCardProps {
  backgroundImage: string;
  subscribers: number;
  writers: number;
  members: number;
  icon: string;
}

const TabContent = ({ activeTab, searchData }) => {
  const categories = [
    "Software Dev",
    "Digital Marketing",
    "Communities",
    "Bootcamps",
    "Design",
  ];
  const filteredData =
    activeTab === "All"
      ? searchData
      : searchData.filter((item: any) => item.category === activeTab);

  const renderCategoryContent = (category: string, data: any) => {
    switch (category) {
      case "Software Dev":
      case "Bootcamps":
        return data.map((item: CommonCardProps, index: number) => (
          <CommonCard
            key={index}
            backgroundImage={item.backgroundImage}
            mainText={item.mainText}
            meetupText={item.meetupText}
            image={item.image}
            attendance={item.attendance}
            attendanceText={item.attendanceText}
            icon={item.icon}
          />
        ));
      case "Digital Marketing":
        return <FeedCard />;
      default:
        return null;
      case "Communities":
        return data.map((item: CommunityCardProps, index: number) => (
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
    }
  };

  return (
    <Box>
      {activeTab === "All" ? (
        categories.map((category) => {
          const categoryData = filteredData.filter(
            (item: any) => item.category === category
          );
          if (categoryData.length > 0) {
            return (
              <Box key={category}>
                <RowFlex>
                  <span className="heading">{category}</span>
                  <Link href={`/search/${category}`}>
                    <span className="see-text">See All</span>
                  </Link>
                </RowFlex>
                <Container>
                  {renderCategoryContent(category, categoryData)}
                </Container>
              </Box>
            );
          }
          return null;
        })
      ) : (
        <Box>
          <RowFlex>
            <span className="heading">{activeTab}</span>
            <Link href={`/search/${activeTab}`}>
              <span className="see-text">See All</span>
            </Link>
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
            {[
              "Software Dev",
              "Design",
              "Communities",
              "Bootcamps",
              "Digital Marketing",
            ].map((tab) => (
              <TabButton
                key={tab}
                active={activeTab === tab}
                onClick={() => handleTabClick(tab)}
              >
                {tab}
              </TabButton>
            ))}
          </TabContainer>
          <TabContent activeTab={activeTab} searchData={categoryFilteredData} />
        </Box>
      </SearchWrapper>
    </SearchContainer>
  );
};

export default SearchInput;
