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
import { RowFlex } from "@/styles/feeds-styles";
import CommonCard from "../mmcCard/CommonCard";
import Link from "next/link";
import { useQuery } from "@apollo/client";
import { FEEDS_PLAN } from "@/queries/subscription";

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

const SearchInput = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: subscriptionPlan,
    loading: loadingSubscription,
    error: errorSubscription,
    refetch: refetchSubscriptions,
  } = useQuery(FEEDS_PLAN);

  console.log("subscriptionPlan", subscriptionPlan);

  const handleTabClick = (tab: React.SetStateAction<string>) => {
    setActiveTab(tab);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const filteredData = () => {
    const categories = subscriptionPlan?.categories || [];

    if (activeTab === "All") {
      return categories;
    }
    const query = searchQuery.trim().toLowerCase();
    const filterBy = query !== "" ? query : activeTab.toLowerCase();

    return categories.filter((item: any) =>
      item.name?.toLowerCase().includes(filterBy)
    );
  };

  if (loadingSubscription) return <p>Loading...</p>;
  if (errorSubscription) return <p>Error: {errorSubscription.message}</p>;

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
            {subscriptionPlan?.categories?.map((tab, index) => (
              <TabButton
                key={index}
                active={activeTab === tab.name}
                onClick={() => handleTabClick(tab.name)}
              >
                {tab.name}
              </TabButton>
            ))}
          </TabContainer>
          {/* <TabContent activeTab={activeTab} searchData={categoryFilteredData} /> */}

          {filteredData()?.map((item, index) => (
            <Box key={index}>
              <RowFlex>
                <span
                  className="heading"
                  style={{
                    textTransform: "capitalize",
                  }}
                >
                  {item.name}
                </span>
                <Link href={`/feed/${item.id}`}>
                  <span className="see-text">See All</span>
                </Link>
              </RowFlex>
              <Box
                sx={{
                  display: "flex",
                  width: "100%",
                  gap: "1rem",
                  overflow: "auto",
                }}
              >
                {item.posts.map((post, postIndex) => {
                  console.log("post", post.media?.[0]?.url); // This will print each post item to the console
                  return (
                    <Box
                      key={postIndex}
                      sx={{
                        display: "flex",
                      }}
                    >
                      <CommonCard
                        backgroundImage={post.media?.[0]?.url || "/grl.png"}
                        mainText={post.title}
                        meetupText={
                          post.summary.slice(0, 70) +
                          (post.summary.length > 70 ? "..." : "")
                        }
                        image={post.image}
                        attendanceText={post.attendanceText}
                        icon={post.icon}
                      />
                    </Box>
                  );
                })}
              </Box>
            </Box>
          ))}
        </Box>
      </SearchWrapper>
    </SearchContainer>
  );
};

export default SearchInput;
