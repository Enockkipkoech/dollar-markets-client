import React from "react";
import CommonCard, { Container } from "@/components/mmcCard/CommonCard";
import { Box } from "@mui/material";
import { RowFlex, Wrapper } from "@/styles/feeds-styles";

const Feeds = () => {
  const Data = [
    {
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending"
    },
    {
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending"
    },
    {
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending"
    },
    {
      backgroundImage: "/grl.png",
      mainText: "LSM MENTORS",
      meetupText: "Meetup",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending"
    }
  ];
  const bootcamp = [
    {
      backgroundImage: "/cod.png",
      mainText: "GDE Flutter",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png"
    },
    {
      backgroundImage: "/bry.png",
      mainText: "Binance P2P",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png"
    },
    {
      backgroundImage: "/cod.png",
      mainText: "GDE Flutter",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png"
    },
    {
      backgroundImage: "/bry.png",
      mainText: "Binance P2P",
      meetupText: "Bootcamp",
      image: "/people.png",
      attendance: 112,
      attendanceText: "Attending",
      icon: "/google.png"
    }
  ];

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        height: "100vh",
        background: "#9FAFFF"

        // backgroundColor: "#9FAFFF"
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

        {/* bootcamps */}
        <RowFlex>
          <span className="heading">Mentorships</span>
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
      </Wrapper>
    </Box>
  );
};

export default Feeds;
