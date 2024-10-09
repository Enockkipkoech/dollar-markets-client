import DefaultLayout from "@/components/layouts";
import { BlueButton } from "@/styles/Buttons";
import { NewsContainer, NewsWrapper } from "@/styles/news-styles";
import { Typography } from "@mui/material";
import { Box } from "@mui/material";
import { useRouter } from "next/router";
import React from "react";

const NewsFeed = () => {
  const router = useRouter();
  return (
    <DefaultLayout pageTitle="Dollar App | News">
      <NewsContainer>
        <NewsWrapper>
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontSize: "2rem",
              fontWeight: "600",
              marginTop: "2rem"
            }}
          >
            Get{" "}
            <span
              style={{
                color: "#D6FC3E"
              }}
            >
              Rewarded
            </span>{" "}
            for using Dollars App
          </Typography>
          <Typography sx={{ fontFamily: "DM Sans" }}>
            Enjoy instant rewards through airdrops, increase your balance with
            sign-up bonuses, and multiply your earnings by inviting friends–
            earn bonuses when they join and start copy trading.
          </Typography>
          <Box
            sx={{
              background: "#212126",
              borderRadius: "10px",
              padding: "30px 20px",
              display: "flex",
              gap: "3rem",
              // justifyContent: "space-between",
              alignItems: "center",
              marginTop: "1.5rem"
            }}
          >
            <Typography
              sx={{
                fontFamily: "DM Sans",
                fontSize: "1rem",
                fontWeight: "600"
                // width: "max-content"
              }}
            >
              <span
                style={{
                  color: "#D6FC3E"
                }}
              >
                Airdrops
              </span>
              <br /> Sign Up bonuses <br />& More
            </Typography>
            <Box>
              {/* <Image src="/explore/gift.svg" height={101} width={67} alt="" /> */}
              <img src="/explore/gift.svg" alt="gift" />
            </Box>
          </Box>
          <BlueButton
            sx={{ fontFamily: "DM Sans" }}
            onClick={() => {
              router.push("/news");
            }}
          >
            get Started
          </BlueButton>
        </NewsWrapper>
      </NewsContainer>
    </DefaultLayout>
  );
};

export default NewsFeed;
