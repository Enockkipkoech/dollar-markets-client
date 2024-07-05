import DefaultLayout from "@/components/layouts";
import {
  GuideCardContainer,
  GuidesColumn,
  GuidesFlex,
  GuideContainer,
  GuideWrapper,
  GuidesSingleCard,
  GdCardImg,
  MentorsButton
} from "@/styles/guides/guides-styles";
import { Box, Rating, Typography } from "@mui/material";
import Image from "next/image";
import React from "react";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import { useRouter } from "next/router";
import { mentorsData } from "@/components/workOnline/Mentors";

const Mentor = () => {
  const [value, setValue] = React.useState<number | null>(2);
  const router = useRouter();
  const {name} = router.query;

  const decodedName = decodeURIComponent(name as string);
  console.log("Decoded Name:", decodedName); // Logging for debugging

  const mentor = mentorsData.find((mentor) => mentor.name === name);

  if (!mentor) {
    return  <DefaultLayout>
    <GuideContainer>
      <GuideWrapper>
        <GuideCardContainer>
          Mentor Not Found
        </GuideCardContainer>
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  }

  return (
    <DefaultLayout>
      <GuideContainer>
        <GuideWrapper>
          <GuideCardContainer>
            <GdCardImg>
              <Image
                src={mentor.image}
                alt={mentor.name}
                width={100}
                height={100}
              />
            </GdCardImg>

            <GuidesColumn>
              <GuidesFlex>
                <span className="seo">{mentor.designation}</span>
                <BookmarkBorderIcon
                  sx={{ color: "#FFFFFF", cursor: "pointer" }}
                />
              </GuidesFlex>
              <span className="lesson">33+ lessons</span>
              <span className="contenttxt">
                Become a certified Mentor and get gigs from all over the
                world
              </span>
              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end"
                }}
              >
                {/* <GuidesButton>
                  <Box className="text">View Profile</Box>
                  <Image
                    src="/guides/Arrowupright.svg"
                    alt="buttton txt"
                    width={14}
                    height={14}
                  />
                </GuidesButton> */}
              </Box>
            </GuidesColumn>
          </GuideCardContainer>

          <GuidesSingleCard sx={{ height: "auto" }}>
            {/* <CardImg>
              <Image
                src="/guides/imgcard.png"
                alt="Transcription"
                width={330}
                height={130}
              />
            </CardImg> */}
            <span className="title">{mentor.name}</span>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                marginTop: "5px"
              }}
            >
              <Typography
                component="legend"
                color={"#52565C"}
                fontSize={"12px"}
              >
                {mentor.designation}
              </Typography>
              <Rating
                name="simple-controlled"
                value={value}
                size="small"
                onChange={(event, newValue) => {
                  setValue(newValue);
                }}
              />
              <Typography
                component="legend"
                color={"#52565C"}
                fontSize={"12px"}
              >
                ({mentor.reviews})
              </Typography>
              {/* &#8226; */}
              {/* <Typography
                component="legend"
                color={"#52565C"}
                fontSize={"12px"}
              >
                ABC
              </Typography> */}
            </Box>
            <span className="text" style={{ marginTop: "20px" }}>
              {/* Learn from experts how to undertake research and create compelling
              content online and get paid
              <br />
              Learn from experts how to undertake research and create compelling
              content online and get paid */}
              {mentor.bio}
            </span>

            <Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                  mt: "10px"
                }}
              >
                <Box
                  sx={{
                    width: "50px",
                    height: "50px",
                    background: "#60D669",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer"
                  }}
                >
                  <Image
                    src="/guides/whatsapp.svg"
                    alt="whatsapp icon"
                    width={40}
                    height={40}
                  />
                </Box>

                <MentorsButton>
                  <span
                    className="text"
                    onClick={() => {
                      window.open(
                        "https://calendly.com/d/cn6t-svk-y5y/speak-to-an-expert",
                        "_blank",
                        "noopener,noreferrer"
                      );
                    }}
                  >
                    Book Now
                  </span>
                </MentorsButton>
              </Box>
            </Box>
          </GuidesSingleCard>
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default Mentor;
