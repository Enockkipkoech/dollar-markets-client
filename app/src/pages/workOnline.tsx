import React from "react";
import LiveNews from "@/components/workOnline/liveNews";
import NewsCollection from "@/components/workOnline/newsCollection";
import DefaultLayout from "@/components/layouts";
import TrendingNews from "@/components/workOnline/trendingNews";
import MakeMoney from "@/components/workOnline/MakeMoney";
import MoneyBlogs from "@/components/workOnline/MoneyBlogs";
import Learn from "@/components/workOnline/Learn";
import TrendingSingle from "@/components/workOnline/trendingSingle";
import AroundWeb from "@/components/workOnline/AroundWeb";
import OnlineWork from "@/components/workOnline/OnlineWork";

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
