import React from "react";
import DefaultLayout from "@/components/layouts";
import { Box } from "@mui/material";
import { BigWhiteTypo, CardWhiteTypo } from "@/styles/Typos";
import { WhiteButton } from "@/styles/Buttons";
import Image from "next/image";

const Configure = () => {
  return (
    <DefaultLayout>
      {" "}
      <Box sx={{ background: "#F8F9FA", p: "2%", minHeight: "100vh" }}>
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
        <Box sx={{ p: "18px 10px  18px  10px", background: "#fff", mt: "7%" }}>
          <Image src="/mpesa.png" width={53} height={21} alt="" />
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export default Configure;
