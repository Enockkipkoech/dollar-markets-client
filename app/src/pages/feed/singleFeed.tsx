import React from "react";
import {
  BackgroundSection,
  Chevron,
  FeedData,
  FeedDataTitle,
  FeedDetails,
  FeedSocials,
  FeedText,
  SingleContent,
  SingleFeedContainer,
  SingleFeedDetails,
  SingleFeedTitle,
  SingleWrapper,
} from "@/styles/singleFeed-styles";
import Image from "next/image";
import { Box } from "@mui/material";
import CommonButton from "@/components/commonBtn";
import { useRouter } from "next/router";
import Link from "next/link";
import DefaultLayout from "@/components/layouts";

const SingleFeed = () => {
  const router = useRouter();
  const item = router.query;

  if (!item) {
    return <div>Loading...</div>;
  }

  const handleGoBack = () => {
    router.back();
  };

  return (
    <DefaultLayout pageTitle="Dollar App | feed">
      <SingleFeedContainer>
        <div onClick={handleGoBack}>
          {/* color should be changed to atleast black */}
          <Chevron src="/LeftChevron.svg" alt="leftChevron" />
        </div>
        <BackgroundSection
          backgroundImageUrl={
            Array.isArray(item.backgroundImage)
              ? item.backgroundImage[0]
              : item.backgroundImage || ""
          }
        />
        <SingleWrapper>
          <SingleContent>
            <SingleFeedTitle>
              {item.icon && (
                <img
                  src={
                    Array.isArray(item.icon) ? item.icon[0] : item.icon || ""
                  }
                  alt="icon"
                  style={{ width: "13px", height: "13px" }}
                />
              )}
              {item.topics || "Google GDE Bootcamp"}
            </SingleFeedTitle>
            <SingleFeedDetails>
              <FeedDetails>
                <Image
                  src="/PersonsProfile.svg"
                  height={10}
                  width={10}
                  alt="persons"
                />
                <Box>{item.attendance || 112} Attending</Box>
              </FeedDetails>
              <FeedDetails>
                <Image
                  src="/CalendarLogo.svg"
                  height={10}
                  width={10}
                  alt="calender"
                />
                <Box>{item.sessions || 2} sessions</Box>
              </FeedDetails>
            </SingleFeedDetails>
            <FeedData>
              <FeedDataTitle>
                About {item.title || "GDE Bootcamp"}
              </FeedDataTitle>
              <FeedText>
                {item.summary ||
                  `Lorem ipsum dolor sit amet consectetur. Sed integer am congue enim
              libero urna odio. In accumsan odio mauris nibh. Et elementum enim
              at enim montes aliquam elit pellentesque nulla. Eget urna turpis
              nunc diam facilisis facilisis tempus. Lorem ipsum dolor sit amet
              consectetur.`}
              </FeedText>
            </FeedData>
            <FeedSocials>
              <Box
                sx={{
                  fontFamily: "Montserrat",
                  fontWeight: "500",
                  fontSize: "11px",
                }}
              >
                Organised by {item.author || "Google"}
              </Box>
              <Box
                sx={{
                  display: "flex",
                  gap: "1rem",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    gap: "3px",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "12px",
                  }}
                >
                  <Image
                    src="/HeartLogo.svg"
                    height={20}
                    width={20}
                    alt="heartLogo"
                  />
                  {item.likes || 13}
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    gap: "3px",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "12px",
                  }}
                >
                  <Image
                    src="/Message.svg"
                    height={20}
                    width={20}
                    alt="messageLogo"
                  />
                  {item.comments || 21}
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    gap: "3px",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: "12px",
                  }}
                >
                  <Image
                    src="/ShareLogo.svg"
                    height={20}
                    width={20}
                    alt="shareLogo"
                  />
                  {item.shares || 33}
                </Box>
              </Box>
            </FeedSocials>
            <Box sx={{ paddingBottom: "2rem" }}>
              {typeof item.link === "string" && (
                <Link href={item.link} target="_blank">
                  <CommonButton text="Attend" />
                </Link>
              )}
            </Box>
          </SingleContent>
        </SingleWrapper>
      </SingleFeedContainer>
    </DefaultLayout>
  );
};

export default SingleFeed;
