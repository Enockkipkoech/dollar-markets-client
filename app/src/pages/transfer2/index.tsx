import React from "react";
import Transfer from "@/components/transferComponent/transfer";
import withAuth from "@/wraps/withAuth";
import Transfer2 from "@/components/transferComponent/transfer2";

const transfer2 = () => {
  return (
    <>
      <Transfer2 />
    </>
  );
};

export default withAuth(transfer2);
