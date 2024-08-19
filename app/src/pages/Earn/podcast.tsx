import DefaultLayout from "@/components/layouts";
import { Container } from "@/components/mmcCard/CommonCard";
import LinkedAvatars from "@/components/workOnline/AvatarGroup";
// import AvatarGroup from "@/components/workOnline/AvatarGroup";
import { mentorsData } from "@/components/workOnline/Mentors";
import { GuideWrapper } from "@/styles/guides";
import { EventText } from "@/styles/guides/events-styles";
import { GuideContainer, GuidesButton } from "@/styles/guides/guides-styles";
import { BlogsImgContainer, WorkGuidesCard } from "@/styles/OnlineWork-styles";
import withAuth from "@/wraps/withAuth";
import { Avatar, AvatarGroup, Box, Rating } from "@mui/material";
import Image from "next/image";
import React from "react";

// interface PodcastProps{

// }
const Podcast = () => {
  const podcastData = [
    {
      name: "Rev Transcribers",
      designation: "Software Engineer",
      rating: 4,
      reviews: 16,
      image: "/guides/monte.jpg",
      desc: "Polish your Coding Skill with software Expert and get gigs from all over the world.",
      bio: "I'm an experienced Full Stack Developer with more than 6 years expertise in Python, Django, JavaScript and React, dedicated to building robust and scalable web applications from front-end to back-end.",
    },
    {
      name: "Rev Transcribers",
      designation: "Software Engineer",
      rating: 4,
      reviews: 16,
      image: "/guides/monte.jpg",
      desc: "Polish your Coding Skill with software Expert and get gigs from all over the world.",
      bio: "I'm an experienced Full Stack Developer with more than 6 years expertise in Python, Django, JavaScript and React, dedicated to building robust and scalable web applications from front-end to back-end.",
    },
  ];

  const users = [
    { id: 1, name: "John Doe", imageUrl: "/guides/avator.svg" },
    { id: 2, name: "Jane Smith", imageUrl: "/guides/avator.svg" },
    { id: 3, name: "Bob Johnson", imageUrl: "/guides/avator.svg" },
    { id: 4, name: "Alice Brown", imageUrl: "/guides/avator.svg" },
    { id: 5, name: "Charlie Wilson", imageUrl: "/guides/avator.svg" },
  ];
  return (
    <DefaultLayout>
      <GuideContainer sx={{ gap: "10px" }}>
        {/* <GuideWrapper sx={{ gap: "10px" }}> */}
        <Box
          sx={{
            width: "100%",
            color: "#FFFFFF",
            fontSize: "18px",
            fontWeight: "400",
            textAlign: "flex-start",
          }}
        >
          Upcoming Events
        </Box>
        <Box
          sx={{
            width: "100%",
            color: "#FFFFFF",
            fontSize: "18px",
            fontWeight: "400",
            textAlign: "flex-start",
          }}
        >
          Video section
        </Box>
        <Container>
          {podcastData.map((mentors, index) => (
            <WorkGuidesCard
              key={index}
              sx={{
                minWidth: "220px",
                display: "flex",
                justifyContent: "flex-start",
              }}
            >
              <BlogsImgContainer bgImage="/guides/podcast.png" />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "7px",
                  justifyContent: "flex-start",
                  padding: "6px 5px 7px 10px",
                  width: "100%",
                }}
              >
                <span className="title">{mentors.name}</span>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <EventText>
                    {/* <AvatarGroup max={2}>
                      <Avatar alt="Remy Sharp" src="/guides/avator.svg" />
                      <Avatar alt="avatot" src="/guides/oval.svg" />
                      <Avatar alt="Cindy Baker" src="/guides/avator.svg" />
                    </AvatarGroup> */}
                    <LinkedAvatars users={users} />
                    +20 joined
                  </EventText>
                  <Box
                    sx={{ display: "flex", alignItems: "center", gap: "5px" }}
                  >
                    <Image
                      src="/guides/star.svg"
                      alt="star"
                      width={12}
                      height={12}
                    />
                    {/* <Rating
                    name="size-small"
                    value={mentors.rating}
                    size="small"
                  /> */}
                    <span className="text">4.8({mentors.reviews})</span>
                  </Box>
                </Box>

                <GuidesButton sx={{ marginTop: "7px" }}>
                  <Box
                    className="text"
                    // onClick={() => {
                    //     window.open(
                    //       "https://calendly.com/d/cn6t-svk-y5y/speak-to-an-expert",
                    //       "_blank",
                    //       "noopener,noreferrer"
                    //     );
                    //   }}
                    // onClick={() => {
                    //     router.push({
                    //       pathname: '/mentors/[name]',
                    //       query: { name: mentors.name }
                    //     });
                    //   }}
                    // onClick={() => {
                    //   router.push("/workOnline/singleGuide");
                    // }}
                  >
                    View
                  </Box>
                  <Image
                    src="/guides/Arrowupright.svg"
                    alt="buttton txt"
                    width={14}
                    height={14}
                  />
                </GuidesButton>
              </Box>
            </WorkGuidesCard>
          ))}
          {/* <WorkGuidesCard sx={{ minWidth: "220px" }}>
            <BlogsImgContainer bgImage="guides.png/" />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
                padding: "12px 5px 7px 10px",
                width: "100%"
              }}
            >
              <span className="title">Mumbu Avery</span>

              <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <span className="text">Fashion Design</span>
                <Rating
                  name="simple-controlled"
                  value={value}
                  size="small"
                  onChange={(event, newValue) => {
                    setValue(newValue);
                  }}
                />
                <span className="text">(16)</span>
              </Box>

              <GuidesButton sx={{ marginTop: "7px" }}>
                <Box
                  className="text"
                  onClick={() => {
                    router.push("/workOnline/singleGuide");
                  }}
                >
                  Book
                </Box>
                <Image
                  src="/guides/Arrowupright.svg"
                  alt="buttton txt"
                  width={14}
                  height={14}
                />
              </GuidesButton>
            </Box>
          </WorkGuidesCard> */}
        </Container>
        {/* </GuideWrapper> */}
      </GuideContainer>
    </DefaultLayout>
  );
};

export default withAuth(Podcast);
