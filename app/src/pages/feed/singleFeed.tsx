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
import { useRouter } from "next/navigation";

const SingleFeed = () => {
  const router = useRouter();

  const handleGoBack = () => {
    router.back();
  };
  return (
    <SingleFeedContainer>
      <div onClick={handleGoBack}>
        <Chevron src="/LeftChevron.svg" alt="leftChevron" />
      </div>
      <BackgroundSection />
      <SingleWrapper>
        <SingleContent>
          <SingleFeedTitle>
            <Image
              src="/GoogleLogo.svg"
              height={13}
              width={13}
              alt="googleLogo"
            />
            Google GDE Bootcamp
          </SingleFeedTitle>
          <SingleFeedDetails>
            <FeedDetails>
              <Image
                src="/PersonsProfile.svg"
                height={10}
                width={10}
                alt="persons"
              />
              <Box>112 Attending</Box>
            </FeedDetails>
            <FeedDetails>
              <Image
                src="/CalendarLogo.svg"
                height={10}
                width={10}
                alt="calender"
              />
              <Box>2 sessions</Box>
            </FeedDetails>
          </SingleFeedDetails>
          <FeedData>
            <FeedDataTitle>About GDE Bootcamp</FeedDataTitle>
            <FeedText>
              Lorem ipsum dolor sit amet consectetur. Sed integer am congue enim
              libero urna odio. In accumsan odio mauris nibh. Et elementum enim
              at enim montes aliquam elit pellentesque nulla. Eget urna turpis
              nunc diam facilisis facilisis tempus. Lorem ipsum dolor sit amet
              consectetur.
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
              Organised by Google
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
                13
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
                21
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
                33
              </Box>
            </Box>
          </FeedSocials>
          <Box sx={{}}>
            <CommonButton text="Attend" />
          </Box>
        </SingleContent>
      </SingleWrapper>
    </SingleFeedContainer>
  );
};

export default SingleFeed;
