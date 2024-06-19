import React from "react";
import LiveNews from "@/components/workOnline/liveNews";
import NewsCollection from "@/components/workOnline/newsCollection";
import DefaultLayout from "@/components/layouts";
import TrendingNews from "@/components/workOnline/trendingNews";
import TrendingSingle from "@/components/workOnline/trendingSingle";
import MakeMoney from "@/components/workOnline/MakeMoney";

const WorkOnline = () => {
  return (
    <div>
      <DefaultLayout>
        <LiveNews />
        <MakeMoney/>
        <NewsCollection />
        {/* <TrendingNews />
        <TrendingSingle /> */}
      </DefaultLayout>
    </div>
  );
};

export default WorkOnline;
