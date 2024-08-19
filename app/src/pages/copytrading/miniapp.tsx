import React from "react";
import { TradersData } from "@/components/sapp";
import DefaultLayout from "@/components/layouts";
import withAuth from "@/wraps/withAuth";

const Miniapp = () => {
  return (
    <div>
      <DefaultLayout>
        <TradersData />
      </DefaultLayout>
    </div>
  );
};

export default withAuth(Miniapp);
