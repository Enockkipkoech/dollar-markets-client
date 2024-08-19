import React from "react";
import Challenge from "@/components/sapp/Challenge";
import DefaultLayout from "@/components/layouts";
import withAuth from "@/wraps/withAuth";

const Hackathons = () => {
  return (
    <DefaultLayout noPadding>
      <Challenge />
    </DefaultLayout>
  );
};

export default withAuth(Hackathons);
