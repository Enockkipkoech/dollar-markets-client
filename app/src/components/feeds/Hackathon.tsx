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
      <SearchContainer style={{ marginTop: "1px" }}>
        <SearchWrapper sx={{ padding: "0px" }}>
          <SearchBox sx={{ padding: "0px 2px" }}>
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