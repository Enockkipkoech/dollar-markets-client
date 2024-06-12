import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { FEEDS_PLAN, SINGLE_FEED } from "@/queries/subscription";
import { Box, styled } from "@mui/material";
import Image from "next/image";
import SearchIcon from "../../../public/searchIcon.svg";
import SearchBarIcon from "../../../public/searchBarIcon.svg";
import {
  SearchContainer,
  SearchWrapper,
  SearchBox,
  SearchIconLeft,
  SearchIconRight,
  SearchBar,
  TabButton,
  TabContainer,
} from "@/styles/search-styles";
import SocialMediaFeed from "@/components/feedCard/socialMediaFeed";
import {
  MoneyCard,
  ProfileCard,
  MoneyTitle,
  MoneySubTitle,
} from "@/styles/pwa-styles";
import { RowFlex } from "@/styles/feeds-styles";
import DefaultLayout from "@/components/layouts";

const CategoryPage = () => {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const router = useRouter();
  const categoryId = router.query.category;

  const {
    data: singleData,
    error,
    loading,
  } = useQuery(SINGLE_FEED, {
    variables: { where: { id: categoryId } },
  });

  console.log("datafirst", singleData);

  const calculateTimeDifference = (createdAt) => {
    const now = new Date();
    const postDate = new Date(createdAt);
    const difference = Math.floor((Number(now) - Number(postDate)) / 1000); // Difference in seconds

    const minutes = Math.floor(difference / 60);
    const hours = Math.floor(difference / 3600);
    const days = Math.floor(difference / 86400);

    if (days > 0) {
      return `${days}d ago`;
    } else if (hours > 0) {
      return `${hours}h ago`;
    } else if (minutes > 0) {
      return `${minutes}m ago`;
    } else {
      return `Just now`;
    }
  };
  const getUniqueTopics = (posts: any[]) => {
    const topics = posts.map((post) => post.topics);
    return ["All", ...new Set(topics)];
  };

  useEffect(() => {
    if (singleData && singleData.category) {
      const topics = getUniqueTopics(singleData.category.posts);
      if (topics.length > 0) {
        setActiveTab("All"); // Set "All" as the initial active tab
      }
    }
  }, [singleData]);

  const handleTabClick = (topic: string) => {
    setActiveTab(topic);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
  };

  const filteredData = () => {
    const categories = singleData?.category?.posts || [];
    if (activeTab === "All") {
      return categories;
    }
    const query = searchQuery.trim().toLowerCase();
    const filterBy = query !== "" ? query : activeTab.toLowerCase();

    return categories.filter((item: any) =>
      item.topics?.toLowerCase().includes(filterBy)
    );
  };

  console.log("filteredData", filteredData);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const uniqueTopics = getUniqueTopics(singleData?.category?.posts || []);

  // const handleCardClick = () => {
  //   router.push({
  //     pathname: "/feed/singleFeed",
  //     query: { ...item }
  //   });
  // };
  return (
    <DefaultLayout pageTitle="Feeds">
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
          <TabContainer>
            {uniqueTopics.map((topic) => (
              <TabButton
                key={topic}
                active={activeTab === topic}
                onClick={() => handleTabClick(topic)}
              >
                {topic}
              </TabButton>
            ))}
          </TabContainer>

          {/* Conditionally render activeTab */}
          {activeTab !== "All" && (
            <RowFlex>
              <span
                className="heading"
                style={{
                  textTransform: "capitalize",
                }}
              >
                {activeTab}
              </span>
            </RowFlex>
          )}

          {/* map the filteredData */}
          {filteredData().map((item: any, index: number) => (
            <Box key={index}>
              <MoneyCard
                sx={{
                  boxShadow: 2,
                  border: "1px solid white",
                  marginBottom: "15px",
                }}
                onClick={() =>
                  router.push({
                    pathname: "/feed/singleFeed",
                    query: { ...item, imageUrl: item.imageUrl || "/grl.png" },
                  })
                }
              >
                {/* <Box>{activeTab}</Box> */}
                <ProfileCard>
                  <Box
                    sx={{
                      borderRadius: "10%",
                      overflow: "hidden",
                      width: 100,
                      height: 120,
                    }}
                  >
                    <Image
                      src={item.media?.[0]?.url || "/grl.png"}
                      height={120}
                      width={100}
                      alt="person"
                    />
                  </Box>
                </ProfileCard>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                    maxWidth: "220px",
                  }}
                >
                  <MoneyTitle>
                    <span className="currency-earn">
                      {item.title.slice(0, 40) +
                        (item.summary.length > 40 ? "..." : "")}
                    </span>
                  </MoneyTitle>
                  <Box sx={{ height: "70px" }}>
                    <MoneySubTitle>
                      {item.summary.slice(0, 120) +
                        (item.summary.length > 120 ? "..." : "")}
                    </MoneySubTitle>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      pt: "5px",
                    }}
                  >
                    <Box
                      sx={{
                        color: "#707070",
                        fontSize: "10px",
                        fontFamily: "Montserrat",
                      }}
                    >
                      {calculateTimeDifference(item.createdAt)}
                    </Box>
                    <Box>
                      <SocialMediaFeed />
                    </Box>
                  </Box>
                </Box>
              </MoneyCard>
            </Box>
          ))}
        </SearchWrapper>
      </SearchContainer>
    </DefaultLayout>
  );
};

export default CategoryPage;
