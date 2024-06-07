import React from "react";
import NewsFeed from "@/components/newsFeed";
import DefaultLayout from "@/components/layouts";

const News = () => {
  return (
    <DefaultLayout pageTitle="Dollar App | News">
      <NewsFeed />
    </DefaultLayout>
  );
};

export default News;
