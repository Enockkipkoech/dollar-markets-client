import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box } from "@mui/material";
import {
  BigWhiteTypo,
  BlackTypo,
  CardWhiteTypo,
  GreyTypo
} from "@/styles/Typos";
import { BlueButton, WhiteButton } from "@/styles/Buttons";
import Image from "next/image";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { CustomTextField } from "@/components/textFields/textFields";
import { useRouter } from "next/router";

const Configure = () => {
  const router = useRouter();
  return (
    <DefaultLayout>
      {" "}
      <Box
        sx={{ background: "#F8F9FA", p: "2%", minHeight: "100vh", mt: "4%" }}
      >
        <Box sx={{ background: "#0063F5", borderRadius: "12px", p: "5%" }}>
          <CardWhiteTypo>Welcome,</CardWhiteTypo>
          <BigWhiteTypo sx={{ mt: "4%" }}>
            Dollar Markets savings account
          </BigWhiteTypo>
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mt: "4%" }}
          >
            <WhiteButton sx={{ height: "30px", alignSelf: "self-end" }}>
              Save and earn
            </WhiteButton>
            <Image src="/dollar.png" width={74} height={41} alt="" />
          </Box>
        </Box>
        <Box
          sx={{
            p: "18px 10px  18px  10px",
            background: "#fff",
            mt: "7%",
            display: "flex",
            borderRadius: "12px",
            boxShadow: "rgba(0, 0, 0, 0.075)",
            justifyContent: "space-between"
          }}
        >
          <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
            {" "}
            <Box>
              {" "}
              <Image src="/mpesa.png" width={53} height={21} alt="" />
            </Box>
            <BlackTypo>Deposit from M-Pesa</BlackTypo>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            {" "}
            <GreyTypo>Recommended</GreyTypo>
            <KeyboardArrowRightIcon
              sx={{ color: "#6C757D", height: "14.07px", width: "14.9px" }}
            />
          </Box>
        </Box>
        <Box sx={{ mt: "7%" }}>
          <BlackTypo sx={{ mb: "2%" }}>Amount to save</BlackTypo>
          <CustomTextField fullWidth helperText="Minimum amount: Kes. 500" />
        </Box>
        <Box sx={{ mt: "7%" }}>
          <BlackTypo sx={{ mb: "2%" }}>Term (Months)</BlackTypo>
          <CustomTextField fullWidth helperText="Select 1-12 months" />
        </Box>
        <BlueButton onClick={() => router.push("/saveandearn/account")}>
          Save now
        </BlueButton>
      </Box>
    </DefaultLayout>
  );
};

export default Configure;
