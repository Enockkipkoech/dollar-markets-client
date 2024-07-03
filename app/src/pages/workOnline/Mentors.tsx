import DefaultLayout from "@/components/layouts";
import { GuideWrapper } from "@/styles/guides";
import {
  CardImg,
  GuideContainer,
  GuidesButton,
  GuidesFlex,
  GuidesSingleCard
} from "@/styles/guides/guides-styles";
import { Box, Rating, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";

interface MentorsProps {
  image: string;
  name: string;
  rating: number;
  count: number;
  title: string;
  company: string;
}
const Mentors = () => {
  const [value, setValue] = React.useState<number | null>(2);

  const mentorsdata = [
    {
      image: "/guides/girl.png",
      name: "Mumbu Avery",
      rating: 4,
      count: 16,
      title: "Fashion Designer",
      company: "Mumbu Inc"
    },
    {
      image: "/guides/boy.png",
      name: "Dennis Omomo",
      rating: 4,
      count: 34,
      title: "Copywriter",
      company: "ABC"
    }
  ];
  return (
    <DefaultLayout>
      <GuideContainer>
        <GuideWrapper sx={{gap:"10px"}}>
          <Box
            sx={{
              width: "100%",
              color: "#FFFFFF",
              fontSize: "18px",
              fontWeight: "400",
              textAlign: "flex-start"
            }}
          >
            Mentors
          </Box>
          {/* mapping the mentorsdata */}
          {mentorsdata.map((mentor: MentorsProps, index: number) => (
            <GuidesSingleCard key={index}>
              <CardImg>
                <Image
                  src={mentor.image}
                  alt="Transcription"
                  width={330}
                  height={200}
                />
              </CardImg>
              <GuidesFlex sx={{ marginTop: "15px" }}>
                <Typography component="legend" color={"#52565C"}>
                  {mentor.name}
                </Typography>

                <GuidesButton>
                  <Box className="text">Book</Box>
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
                  fontWeight: 400
                }}
              >
                {mentor.title} &#8226; {mentor.company}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  marginTop: "10px"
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
                <Typography component="legend" color={"#52565C"} fontSize={"10px"}>
                  ({mentor.count})
                </Typography>
              </Box>
            </GuidesSingleCard>
          ))}
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default Mentors;
