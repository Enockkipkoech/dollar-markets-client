import DefaultLayout from "@/components/layouts";
import AroundWeb from "@/components/workOnline/AroundWeb";
import Earn from "@/components/workOnline/Earn";
import Learn from "@/components/workOnline/Learn";
import LiveNews from "@/components/workOnline/liveNews";
import Mentors from "@/components/workOnline/Mentors";
import MoneyBlogs from "@/components/workOnline/MoneyBlogs";
import NewsCollection from "@/components/workOnline/newsCollection";
import OnlineWork from "@/components/workOnline/OnlineWork";
import Tiktok from "@/components/workOnline/Tiktok";
import TrendingSingle from "@/components/workOnline/trendingSingle";
import withAuth from "@/wraps/withAuth";
import React from "react";
const WorkOnline = () => {
  return (
    <div>
      {/* <LiveNews />
        <OnlineWork />
        <Learn />
        <Mentors />
        <MoneyBlogs />
        <TrendingSingle />
        <AroundWeb />
        <br/>
        <NewsCollection /> */}
      {/* <Earn /> */}
      <Tiktok />
      {/* <TrendingNews /> */}
      {/* <MakeMoney /> */}
      {/* <NewsCollection /> */}
    </div>
  );
};

export default withAuth(WorkOnline);
