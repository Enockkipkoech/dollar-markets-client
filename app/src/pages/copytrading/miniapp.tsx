import React from "react";
import { TradersData } from "@/components/sapp";
import DefaultLayout from "@/components/layouts";

const Miniapp = () => {
  return (
    <div>
      <DefaultLayout>
        <TradersData />
      </DefaultLayout>
    </div>
  );
};

export default Miniapp;
