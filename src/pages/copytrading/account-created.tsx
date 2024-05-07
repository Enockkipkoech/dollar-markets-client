import React from "react";
import DefaultLayout from "@/components/layouts";
import {
  CardTexts,
  FlexRowItems,
  SavingsCard,
  WithBackgroundImg,
} from "@/styles/account-styles";
import { Box, Grid } from "@mui/material";
import Image from "next/image";
import { BlackTypo, GreyTypo } from "@/styles/Typos";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { SubPagesWrapper } from "@/styles/common-styles";
import { useRouter } from "next/router";

const Menu = [
  {
    title: "deposit",
    icon: "/explorer/deposit.svg",
    path: "/copytrading/deposit",
  },
  {
    title: "withdraw",
    icon: "/explorer/widthraw.svg",
    path: "",
  },
  {
    title: "transfer",
    icon: "/explorer/transfer.svg",
    path: "",
  },
  {
    title: "history",
    icon: "/explorer/history.svg",
    path: "",
  },
];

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
  const router = useRouter();
  return (
    <DefaultLayout>
      <SubPagesWrapper>
        <BalanceCardWrapper>
          <CardTexts>
            <Box className="smallText">Balance</Box>
            <FlexRowItems sx={{ gap: "10px", alignItems: "center" }}>
              <span className="bigText">KES. 7,630.0</span>
              <RemoveRedEyeOutlinedIcon
                fontSize="small"
                sx={{ color: "#000", cursor: "pointer" }}
              />
            </FlexRowItems>
          </CardTexts>
        </BalanceCardWrapper>
        <Grid container sx={{ marginTop: "20px" }}>
          {Menu.map((item, index) => (
            <Grid item xs={3} key={index}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#FFFFFF",
                  height: "72px",
                  borderRadius: "8px",
                  width: "75px",
                  margin: "auto",
                  gap: "5px",
                  cursor: "pointer",
                  boxShadow: "0px 2px 4px 0px #00000013",
                }}
                onClick={() => router.push(item.path)}
              >
                <Image src={item.icon} width={32} height={32} alt="" />
                <Box
                  sx={{
                    color: "#6C757D",
                    fontFamily: "Roboto",
                    fontWeight: "400",
                    fontSize: "12px",
                  }}
                >
                  {item.title}
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Box
          sx={{
            p: "18px 10px  18px  10px",
            background: "#fff",
            mt: "7%",
            display: "flex",
            borderRadius: "12px",
            justifyContent: "space-between",
            width: "100%",
            boxShadow: "0px 2px 4px 0px #00000013",
          }}
        >
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            <Box>
              <Image src="/mpesa.png" width={53} height={21} alt="" />
            </Box>
            <BlackTypo>Deposit from M-Pesa</BlackTypo>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <GreyTypo>Recommended</GreyTypo>
            <KeyboardArrowRightIcon
              sx={{ color: "#6C757D", height: "14.07px", width: "14.9px" }}
            />
          </Box>
        </Box>
      </SubPagesWrapper>
    </DefaultLayout>
  );
};

export default AccountCreated;
