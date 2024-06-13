import React from "react";
import LiveNews from "@/components/workOnline/liveNews";
import NewsCollection from "@/components/workOnline/newsCollection";
import DefaultLayout from "@/components/layouts";

const WorkOnline = () => {
  return (
    <div>
      <DefaultLayout>
        <LiveNews />
        <NewsCollection />
      </DefaultLayout>
    </div>
  );
};

export default WorkOnline;
