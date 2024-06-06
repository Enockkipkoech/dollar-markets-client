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
  TabContainer
} from "@/styles/search-styles";
import SearchIcon from "../../../public/searchIcon.svg";
import SearchBarIcon from "../../../public/searchBarIcon.svg";
import Image from "next/image";
import { Box } from "@mui/material";
import { Communitycard, RowFlex } from "@/styles/feeds-styles";
import CommonCard, { Container, FlexRow } from "../mmcCard/CommonCard";
import FeedCard from "../feedCard";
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

// const TabContent = ({ activeTab, searchData }) => {
//   const categories = [
//     "Software Dev",
//     "Digital Marketing",
//     "Communities",
//     "Bootcamps",
//     "Design"
//   ];
//   const filteredData =
//     activeTab === "All"
//       ? searchData
//       : searchData.filter((item: any) => item.category === activeTab);

//   const renderCategoryContent = (category: string, data: any) => {
//     switch (category) {
//       case "Software Dev":
//       case "Bootcamps":
//         return data.map((item: CommonCardProps, index: number) => (
//           <CommonCard
//             key={index}
//             backgroundImage={item.backgroundImage}
//             mainText={item.mainText}
//             meetupText={item.meetupText}
//             image={item.image}
//             attendance={item.attendance}
//             attendanceText={item.attendanceText}
//             icon={item.icon}
//           />
//         ));
//       case "Digital Marketing":
//         return <FeedCard />;
//       default:
//         return null;
//       case "Communities":
//         return data.map((item: CommunityCardProps, index: number) => (
//           <Communitycard background={item.backgroundImage} key={index}>
//             <span className="sub-text">{item.subscribers}K+</span>
//             <span className="writers-text">{item.writers}</span>
//             <FlexRow>
//               <img
//                 src={item.icon}
//                 alt="img"
//                 style={{ width: "11px", height: "10px" }}
//               />
//               <span className="writers-text">{item.members}</span>
//             </FlexRow>
//           </Communitycard>
//         ));
//     }
//   };

//   return (
//     <Box>
//       {activeTab === "All" ? (
//         categories.map((category) => {
//           const categoryData = filteredData.filter(
//             (item: any) => item.category === category
//           );
//           if (categoryData.length > 0) {
//             return (
//               <Box key={category}>
//                 <RowFlex>
//                   <span className="heading">{category}</span>
//                   <Link href={`/feed/${category}`}>
//                     <span className="see-text">See All</span>
//                   </Link>
//                 </RowFlex>
//                 <Container>
//                   {renderCategoryContent(category, categoryData)}
//                 </Container>
//               </Box>
//             );
//           }
//           return null;
//         })
//       ) : (
//         <Box>
//           <RowFlex>
//             <span className="heading">{activeTab}</span>
//             <Link href={`/feed/${activeTab}`}>
//               <span className="see-text">See All</span>
//             </Link>
//           </RowFlex>
//           <Container>
//             {renderCategoryContent(activeTab, filteredData)}
//           </Container>
//         </Box>
//       )}
//     </Box>
//   );
// };

const SearchInput = ({ data }) => {
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: subscriptionPlan,
    loading: loadingSubscription,
    error: errorSubscription,
    refetch: refetchSubscriptions
  } = useQuery(FEEDS_PLAN);
  console.log("dataSub", subscriptionPlan?.categories);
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

  console.log("filteredData", filteredData(), activeTab);
  // const categoryFilteredData =
  //   activeTab === "All"
  //     ? filteredData
  //     : filteredData.filter((item: any) => item.category === activeTab);

  // useEffect(() => {
  //   const interval=setTimeout

  // }, [refetchSubscriptions]);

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
                <span className="heading">{item.name}</span>
                <Link href={`/feed/${item.name}`}>
                  <span className="see-text">See All</span>
                </Link>
              </RowFlex>
              {item.posts.map((item, index) => (
                <Box
                  sx={{
                    flexDirection: "row !important",
                    overflowX: "auto"
                  }}
                >
                  <CommonCard
                    key={index}
                    backgroundImage={item.backgroundImage}
                    mainText={item.content}
                    meetupText={item.summary}
                    image={item.image}
                    attendance={item.attendance}
                    attendanceText={item.attendanceText}
                    icon={item.icon}
                  />
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </SearchWrapper>
    </SearchContainer>
  );
};

export default SearchInput;
