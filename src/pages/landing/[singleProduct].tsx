import React from "react";
import DefaultLayout from "@/components/layouts";
import { FlexRow, LandingBtn, TableWrapper } from "@/styles/landing-styles";
import { Box } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";
import { MarketAggregator } from "@/components/landing-section";
import { useRouter } from "next/router";
import CommonCard from "./commonCard";

const Product = () => {
  const router = useRouter();
  const currentDate = new Date();

  return (
    <DefaultLayout>
      <Box sx={{ background: "#F8F9FA", p: "20px", mt: "4%" }}>
        <CommonCard />

        <MarketAggregator />
        <TableWrapper sx={{ boxShadow: 2, borderRadius: "10px", p: "10px" }}>
          <FlexRow style={{ width: "100%" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px"
              }}
            >
              {/* <LandingBtn>Attention</LandingBtn> */}
              <LandingBtn>News</LandingBtn>
            </Box>
          
          </FlexRow>
          <Box
            sx={{ width: "100%", borderBottom: "0.5px solid #DCD9CE" }}
          ></Box>
          <span className="home-text">
            Podcasts come in various formats, including interviews, solo
            monologues, panel discussions, and narrative storytelling.
            Experiment with different formats to find what resonates most with
            you.
          </span>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "right"
            }}
          >
            <LandingBtn
              style={{ background: "#0063F5", color: "#ffffff" }}
              onClick={() => router.push("/explorer")}
            >
              View More
            </LandingBtn>
          </Box>
        </TableWrapper>
      </Box>
    </DefaultLayout>
  );
};

export default Product;
