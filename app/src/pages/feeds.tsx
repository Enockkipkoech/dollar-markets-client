import React from "react";
import CommonCard, {
  Container,
  FlexRow,
  Container2,
} from "@/components/mmcCard/CommonCard";
import { HackathonCard } from "@/components/mmcCard/CommonCard";

import { Box } from "@mui/material";
import { Communitycard, RowFlex, Wrapper } from "@/styles/feeds-styles";
import { time } from "console";

const Feeds = () => {
  const Data = [
    {
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
    },
    {
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
    },
    {
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
    },
    {
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
    },
  ];
  const bootcamp = [
    {
      backgroundImage: "/cod.png",
      mainText: "GDE Flutter",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png",
    },
    {
      backgroundImage: "/bry.png",
      mainText: "Binance P2P",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png",
    },
    {
      backgroundImage: "/cod.png",
      mainText: "GDE Flutter",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png",
    },
    {
      backgroundImage: "/bry.png",
      mainText: "Binance P2P",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png",
    },
  ];
  const Community = [
    {
      backgroundImage: "#E0533D",
      subscribers: 3.2,
      writers: "Writers",
      icon: "/people.png",
      members: "Members",
    },
    {
      backgroundImage: "#377CC8",
      subscribers: 3.2,
      writers: "Writers",
      icon: "/people.png",
      members: "Members",
    },
    {
      backgroundImage: "#E0533D",
      subscribers: 3.2,
      writers: "Writers",
      icon: "/people.png",
      members: "Members",
    },
    {
      backgroundImage: "#377CC8",
      subscribers: 3.2,
      writers: "Writers",
      icon: "/people.png",
      members: "Members",
    },
  ];

  const Hackathons = [
    {
      backgroundImage: "",
      mainText: "Making KES 10 - 20K passive income",
      meetupText: "Learn how to make money with crypto.",
      image: "/gold.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/people.png",
      timeAgo: "51s",
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        height: "auto",
        background: "#9FAFFF",
      }}
    >
      <Wrapper>
        <RowFlex>
          <span className="heading">Mentorships</span>
          <span className="see-text">See All</span>
        </RowFlex>
        <Container>
          {Data.map((data, index) => (
            <CommonCard
              key={index}
              backgroundImage={data.backgroundImage}
              mainText={data.mainText}
              meetupText={data.meetupText}
              image={data.image}
              attendance={data.attendance}
              attendanceText={data.attendanceText}
            />
          ))}
        </Container>
        {/* comminities */}
        <RowFlex>
          <span className="heading">Communities</span>
          <span className="see-text">See All</span>
        </RowFlex>
        <Container>
          <Container>
            {Community.map((data, index) => (
              <Communitycard background={data.backgroundImage} key={index}>
                <span className="sub-text">{data.subscribers}K+</span>
                <span className="writers-text">{data.writers}</span>
                <FlexRow>
                  <img
                    src={data.icon}
                    alt="img"
                    style={{ width: "11px", height: "10px" }}
                  />
                  <span className="writers-text">{data.members}</span>
                </FlexRow>
              </Communitycard>
            ))}
          </Container>
        </Container>

        {/* bootcamps */}
        <RowFlex>
          <span className="heading">Bootcamps</span>
          <span className="see-text">See All</span>
        </RowFlex>

        <Container>
          {bootcamp.map((data, index) => (
            <CommonCard
              key={index}
              backgroundImage={data.backgroundImage}
              mainText={data.mainText}
              meetupText={data.meetupText}
              image={data.image}
              attendance={data.attendance}
              attendanceText={data.attendanceText}
              icon={data.icon}
            />
          ))}
        </Container>

        <RowFlex>
          <span className="heading">Hackathons</span>
          <span className="see-text">See All</span>
        </RowFlex>

        <Container2>
          {Hackathons.map((data, index) => (
            <HackathonCard
              key={index}
              backgroundImage={data.backgroundImage}
              mainText={data.mainText}
              meetupText={data.meetupText}
              image={data.image}
              attendance={data.attendance}
              attendanceText={data.attendanceText}
              icon={data.icon}
              timeAgo={data.timeAgo}
            />
          ))}
        </Container2>
      </Wrapper>
    </Box>
  );
};

export default Feeds;
