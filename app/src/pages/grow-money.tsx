import React from "react";
import MoneyCards from "@/components/growMoney/moneyCards";
import { Box } from "@mui/material";
import withAuth from "@/wraps/withAuth";

const GM = () => {
  return (
    <Box>
      <MoneyCards />
    </Box>
  );
};

export default withAuth(GM);
