import React from "react";
import DefaultLayout from "@/components/layouts";
import {
  FlexRow,
  LandingBtn,
  MarketAggText,
  TableWrapper,
  TimeTypo,
} from "@/styles/landing-styles";
import { Box, Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { MarketAggregator } from "@/components/landing-section";
import { useRouter } from "next/router";
import CommonCard from "./commonCard";

const Product = () => {
  const router = useRouter();
  const currentDate = new Date();

  // Get hours and minutes
  const hours = currentDate.getHours();
  const minutes = currentDate.getMinutes();

  // Format hours to 12-hour format
  const formattedHours = hours > 12 ? hours - 12 : hours;
  const ampm = hours >= 12 ? "pm" : "am";

  // Format minutes to two digits
  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;

  // Construct the timestamp string
  const timestamp = `Today at ${formattedHours}:${formattedMinutes}${ampm}`;
  return (
    <DefaultLayout>
      <Box sx={{ background: "#F8F9FA", p: "20px", mt: "4%" }}>
        <CommonCard />
        <FlexRow style={{ marginTop: "20px" }}>
          <MarketAggText>Market Aggregator</MarketAggText>
          <TimeTypo>Last updated: {timestamp}</TimeTypo>
        </FlexRow>
        <MarketAggregator />
        <TableWrapper sx={{ boxShadow: 2, borderRadius: "10px", p: "10px" }}>
          <FlexRow style={{ width: "100%" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <LandingBtn>Attention</LandingBtn>
              <LandingBtn>News</LandingBtn>
            </Box>
            <Button>
              <CloseIcon
                sx={{
                  color: "#0063F5",
                  width: "24px",
                  cursor: "pointer",
                  borderRadius: "50%",
                }}
              />
            </Button>
          </FlexRow>
          <Box
            sx={{ width: "100%", borderBottom: "0.5px solid #DCD9CE" }}
          ></Box>
          <span className="home-text">
            Lorem ipsum dolor sit amet consectetur. Faucibus nulla egestas vitae
            vel etiam ac. Ut euismod erat sed pulvinar sem. Ac adipiscing morbi
            orci maecenas magnis arcu. Diam placerat aliquet sollicitudin sed
            vulputate posuere.
          </span>
          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "right",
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
