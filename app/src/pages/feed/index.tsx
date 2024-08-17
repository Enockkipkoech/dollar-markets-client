import React from "react";
import SearchInput from "@/components/searchInput";
import DefaultLayout from "@/components/layouts";
import withAuth from "@/wraps/withAuth";

const Feed = () => {
  return (
    <DefaultLayout pageTitle="Dollar App | feed">
      <SearchInput />
    </DefaultLayout>
  );
};

export default withAuth(Feed);
