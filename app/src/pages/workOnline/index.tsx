import DefaultLayout from "@/components/layouts";
import AroundWeb from "@/components/workOnline/AroundWeb";
import Learn from "@/components/workOnline/Learn";
import LiveNews from "@/components/workOnline/liveNews";
import Mentors from "@/components/workOnline/Mentors";
import MoneyBlogs from "@/components/workOnline/MoneyBlogs";
import NewsCollection from "@/components/workOnline/newsCollection";
import OnlineWork from "@/components/workOnline/OnlineWork";
import TrendingSingle from "@/components/workOnline/trendingSingle";
import React from "react";
const WorkOnline = () => {
  return (
    <div>
      <DefaultLayout>
        <LiveNews />
        <OnlineWork />
        <Learn />
        <Mentors />
        <MoneyBlogs />
        <TrendingSingle />
        <AroundWeb />
        <br/>
        <NewsCollection />

        {/* <TrendingNews /> */}
        {/* <MakeMoney /> */}
        {/* <NewsCollection /> */}
      </DefaultLayout>
    </div>
  );
};

export default WorkOnline;
