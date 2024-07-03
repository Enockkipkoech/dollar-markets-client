import DefaultLayout from "@/components/layouts";
import AroundWeb from "@/components/workOnline/AroundWeb";
import Learn from "@/components/workOnline/Learn";
import LiveNews from "@/components/workOnline/liveNews";
import MoneyBlogs from "@/components/workOnline/MoneyBlogs";
import OnlineWork from "@/components/workOnline/OnlineWork";
import TrendingSingle from "@/components/workOnline/trendingSingle";
import React from "react";
const WorkOnline = () => {
  return (
    <div>
      <DefaultLayout>
        <LiveNews />
        <MoneyBlogs />
        <OnlineWork />
        <Learn />
        <TrendingSingle />
        <AroundWeb />
        {/* <TrendingNews /> */}
        {/* <MakeMoney /> */}
        {/* <NewsCollection /> */}
      </DefaultLayout>
    </div>
  );
};

export default WorkOnline;
