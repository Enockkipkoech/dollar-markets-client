import React from "react";

const Bootcamp = ({ activeTab, searchData }) => {
  const filtereddata =
    activeTab === "All"
      ? searchData
      : searchData.filter((item: any) => item.category === activeTab);
  return <div>Bootcamp</div>;
};

export default Bootcamp;
