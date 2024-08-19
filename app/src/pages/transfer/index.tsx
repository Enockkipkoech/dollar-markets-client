import React from "react";
import Transfer from "@/components/transferComponent/transfer";
import withAuth from "@/wraps/withAuth";

const transfer = () => {
  return (
    <>
      <Transfer />
    </>
  );
};

export default withAuth(transfer);
