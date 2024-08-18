import React from "react";
import Squad from "@/components/sapp/Squad";
import withAuth from "@/wraps/withAuth";

const SingleSquad = () => {
  return <Squad />;
};

export default withAuth(SingleSquad);
