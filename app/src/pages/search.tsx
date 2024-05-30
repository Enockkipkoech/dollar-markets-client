import React from "react";
import SearchInput from "@/components/searchInput";
import FeedCard from "@/components/feedCard";

const data = [
  { id: 1, name: "Web Development", category: "Software Dev" },
  { id: 2, name: "Graphic Design", category: "Design" },
  {
    id: 3,
    name: "Digital Marketing Strategies",
    category: "Digital Marketing",
  },
  { id: 4, name: "React Crash Course", category: "Software Dev" },
  { id: 5, name: "Logo Design Tips", category: "Design" },
  { id: 6, name: "SEO Basics", category: "Digital Marketing" },
];

const Search = () => {
  return (
    <div>
      <SearchInput data={data} />
      <FeedCard />
    </div>
  );
};

export default Search;
