import DefaultLayout from "@/components/layouts";
import { mentorsData } from "@/components/workOnline/Mentors";
import { GuideWrapper } from "@/styles/guides";
import {
  CardImg,
  GuideContainer,
  GuidesButton,
  GuidesFlex,
  GuidesSingleCard,
} from "@/styles/guides/guides-styles";
import withAuth from "@/wraps/withAuth";
import { Box, Rating, Typography } from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import React from "react";

interface MentorsProps {
  name: string;
  designation: string;
  rating: number;
  reviews: number;
  image: string;
  bio?: string;
  desc?: string;
}
const Mentors = () => {
  const [value, setValue] = React.useState<number | null>(4);
  const router = useRouter();
  return (
    <DefaultLayout>
      <GuideContainer>
        <GuideWrapper sx={{ gap: "10px" }}>
          <Box
            sx={{
              width: "100%",
              color: "#FFFFFF",
              fontSize: "18px",
              fontWeight: "400",
              textAlign: "flex-start",
            }}
          >
            Mentors
          </Box>
          {/* mapping the mentorsdata */}
          {mentorsData.map((mentor: MentorsProps, index: number) => (
            <GuidesSingleCard key={index}>
              <CardImg>
                <Image
                  src={mentor.image}
                  alt={mentor.name}
                  width={330}
                  height={150}
                />
              </CardImg>
              <GuidesFlex sx={{ marginTop: "15px" }}>
                <Typography component="legend" color={"#52565C"}>
                  {mentor.name}
                </Typography>

                <GuidesButton
                  onClick={() => {
                    router.push({
                      pathname: `/workOnline/${encodeURIComponent(
                        mentor.name
                      )}`,
                      query: { name: mentor.name },
                    });
                  }}
                >
                  <Box className="text">View Profile</Box>
                  <Image
                    src="/guides/Arrowupright.svg"
                    alt="buttton txt"
                    width={14}
                    height={14}
                  />
                </GuidesButton>
              </GuidesFlex>
              <Typography
                sx={{
                  marginTop: "10px",
                  color: "#AAAAAA",
                  fontSize: "12px",
                  fontWeight: 400,
                }}
              >
                {mentor.designation}

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    marginTop: "10px",
                  }}
                >
                  <Rating
                    name="simple-controlled"
                    size="small"
                    value={mentor.rating}
                    onChange={(event, newValue) => {
                      setValue(newValue);
                    }}
                  />
                  <Typography
                    component="legend"
                    color={"#52565C"}
                    fontSize={"10px"}
                  >
                    ({mentor.reviews})
                  </Typography>
                </Box>
              </Typography>
            </GuidesSingleCard>
          ))}
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default withAuth(Mentors);
