import React from "react";
import DefaultLayout from "@/components/layouts";
import { SavingsCard, WithBackgroundImg } from "@/styles/account-styles";
import { Box } from "@mui/material";

const BalanceCardWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <SavingsCard
      sx={{
        width: "100%",
        ".coins": {
          position: "absolute",
          right: "15px",
          bottom: "25px",
        },
        ".dots": {
          position: "absolute",
          left: "15px",
          bottom: "25px",
        },
      }}
    >
      <WithBackgroundImg>{children}</WithBackgroundImg>
      <img src="/traders/indicators.svg" alt="" className="dots" />
      <img src="/Coins.svg" alt="" className="coins" />
    </SavingsCard>
  );
};

const AccountCreated = () => {
  return (
    <DefaultLayout>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "100%",
          padding: "20px 15px 0 15px",
          position: "relative",
        }}
      >
        <BalanceCardWrapper>
          <div></div>
        </BalanceCardWrapper>
      </Box>
    </DefaultLayout>
  );
};

export default AccountCreated;
