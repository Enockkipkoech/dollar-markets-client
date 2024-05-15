import React, { useState } from "react";
import DefaultLayout from "@/components/layouts";
import { CardWhiteTypo } from "@/styles/Typos";
import {
  FlexRow,
  LandingBtn,
  MarketAggText,
  TableWrapper,
  TimeTypo,
} from "@/styles/landing-styles";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { MarketAggregator } from "@/components/landing-section";
import { useRouter } from "next/router";
import Image from "next/image";

const Product = () => {
  const [age, setAge] = React.useState("");

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value);
  };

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
        <Box sx={{ background: "#0063F5", borderRadius: "12px", p: "5%" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: "4%",
            }}
          >
            <Box
              sx={{
                color: "#FFFFFF",
                fontFamily: "Inter",
                fontSize: "9px",
                fontWeight: "400",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  alignItems: "start",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  {/* <FormControl sx={{ m: 1, minWidth: 70 }} size="small">
                    <InputLabel id="demo-select-small-label">Age</InputLabel>
                    <Select
                      labelId="demo-select-small-label"
                      id="demo-select-small"
                      value={age}
                      label="Age"
                      onChange={handleChange}
                    >
                      <MenuItem value="">
                        <em>None</em>
                      </MenuItem>
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                  </FormControl> */}
                  Select
                </Box>
                <CardWhiteTypo
                  style={{ fontSize: "20px", fontFamily: "Inter" }}
                >
                  Ksh. 5,000
                </CardWhiteTypo>
              </Box>
            </Box>
            <Box>
              <Image
                src="/landing/graph.svg"
                alt="landing graph"
                width={150}
                height={50}
              />
            </Box>
          </Box>
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mt: "2px" }}
          >
            <Box
              sx={{
                color: "#FFFFFF",
                fontFamily: "Inter",
                fontSize: "9px",
                fontWeight: "400",
              }}
            >
              +0.17
            </Box>
            <Box
              sx={{
                height: "19px",
                width: "130px",
                color: "#FFFFFF",
                borderRadius: "4px",
                fontFamily: "Inter",
                fontSize: "9px",
                fontWeight: "400",
                background: "skyblue",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              $1.000 = +01565BTC
            </Box>
          </Box>
        </Box>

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
