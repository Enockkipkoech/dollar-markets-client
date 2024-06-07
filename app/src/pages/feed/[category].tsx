import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { SINGLE_FEED } from "@/queries/subscription";
import { Box, styled } from "@mui/material";
import Image from "next/image";
import SearchIcon from "../../../public/searchIcon.svg";
import SearchBarIcon from "../../../public/searchBarIcon.svg";
import {
  SearchContainer, SearchWrapper, SearchBox,
  SearchIconLeft, SearchIconRight, SearchBar,
  TabButton, TabContainer
} from "@/styles/search-styles";
import { HackathonCardContainer, EngagementContainer, EngagementText } from "@/components/mmcCard/CommonCard";
import { ImageContainer } from "@/styles/landing-styles";
import { TextContainer } from "@/styles/subscriptionStyles";
import { RowFlex } from "@/styles/feeds-styles";
import SocialMediaFeed from "@/components/feedCard/socialMediaFeed";
import { MoneyCard, ProfileCard, MoneyTitle, MoneySubTitle } from "@/styles/pwa-styles";

const CategoryContainer = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
}));

const Wrapper = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  marginTop: "1rem",
  width: "100%"
}));

const CategoryPage = () => {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const router = useRouter();
  const categoryId = router.query.category;

  const { data: singleData, error, loading } = useQuery(SINGLE_FEED, {
    variables: { where: { id: categoryId } }
  });

  const getUniqueTopics = (posts: any[]) => {
    const topics = posts.map(post => post.topics);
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
    return categories.filter((item) =>
      item.topics.toLowerCase().includes(query || activeTab.toLowerCase())
    );
  };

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
  


        {/* map the filteredData */}
        {filteredData().map((item:any, index:number) => (
          <MoneyCard key={index} sx={{ boxShadow: 2, border: "1px solid white",marginBottom:"15px" }}>
          <ProfileCard>
            <Box
              sx={{
                borderRadius: "10%",
                overflow: "hidden",
                width: 100,
                height: 120
              }}
            >
              {/* <Image src={Crypto} height={120} width={100} alt="person" /> */}
            </Box>
          </ProfileCard>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              maxWidth: "220px"
            }}
          >
            <MoneyTitle>
             
              {/* <span className="currency-earn"> KES 10-10K</span>: */}
              <span className="currency-earn">{item.title}</span>:

            </MoneyTitle>
            <MoneySubTitle>
              {item.content}
            </MoneySubTitle>
            <MoneySubTitle>
              {item.summary}
            </MoneySubTitle>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                pt: "5px"
              }}
            >
              <Box
                sx={{
                  color: "#707070",
                  fontSize: "10px",
                  fontFamily: "Montserrat"
                }}
              >
                25m ago
              </Box>
              <Box>
                <SocialMediaFeed />
              </Box>
            </Box>
          </Box>
        </MoneyCard>
        ))}   
      </SearchWrapper>
    
    </SearchContainer>
  );
};

export default CategoryPage;
