import React from "react";
import {
  ChallengeBtn,
  ChallengeCard,
  CompBtn,
  CompSub,
  CompTitle,
  CompeCard,
  CompetitionContainer,
  SquadLabel,
} from "@/styles/sapp-styles/miniApp-styles";
import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { OverlappingImages } from "./Squad";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

interface Challenge {
  title: string;
  subtitle: string;
  image: string;
  participants: number;
  date: string;
  time: string;
}

const challenges: Challenge[] = [
  {
    title: "Delano Trade-Offs",
    subtitle: "Trading Challenge",
    image: "/EthPic.jpg",
    participants: 23,
    date: "Jul 21",
    time: "8:30 PM EAT",
  },
  {
    title: "Delano Trade-Offs",
    subtitle: "Trading Challenge",
    image: "/EthPic.jpg",
    participants: 23,
    date: "Jul 21",
    time: "8:30 PM EAT",
  },
];

const Competitions = () => {
  return (
    <CompetitionContainer>
      <CompeCard>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-evenly",
            flexDirection: "column",
          }}
        >
          <CompTitle>Invite Your Friends</CompTitle>
          <CompSub>Get $20 gift box</CompSub>
          <CompBtn>Invite</CompBtn>
        </Box>
        <Box sx={{ paddingRight: "1rem" }}>
          <Image src="/Prize.png" height={120} width={130} alt="" />
        </Box>
      </CompeCard>
      {challenges.map((challenge, index) => (
        <ChallengeCard key={index}>
          <Box>
            <Box
              sx={{
                width: "100%",
                maxWidth: "100vw",
                position: "relative",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    paddingBottom: "36.25%",
                  }}
                >
                  <Image
                    src={challenge.image}
                    alt=""
                    layout="fill"
                    objectFit="cover"
                    style={{ borderRadius: "10px" }}
                  />
                </Box>
              </Box>
            </Box>
          </Box>
          <Box
            sx={{
              padding: "14px 10px",
              display: "flex",
              gap: "13px",
              flexDirection: "column",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box>
                <CompTitle>{challenge.title}</CompTitle>
                <CompSub sx={{ color: "#575B66", fontSize: "12px" }}>
                  {challenge.subtitle}
                </CompSub>
              </Box>
              <ChallengeBtn>
                Join
                <ArrowOutwardIcon sx={{ height: "12px", width: "12px" }} />
              </ChallengeBtn>
            </Box>
            <Box>
              <Box sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <OverlappingImages>
                  <Image
                    src="/traderProfile.jpg"
                    height={25}
                    width={25}
                    alt="Trader Profile"
                  />
                  <Image
                    src="/traderProfile.jpg"
                    height={25}
                    width={25}
                    alt="Trader Profile"
                  />
                  <Image
                    src="/traderProfile.jpg"
                    height={25}
                    width={25}
                    alt="Trader Profile"
                  />
                </OverlappingImages>
                <Typography
                  sx={{
                    fontWeight: 400,
                    fontSize: "12px",
                    fontFamily: "Montserrat",
                    color: "#575B66",
                  }}
                >
                  +{challenge.participants} Participants
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  color: "#575B66",
                  fontSize: "12px",
                  fontWeight: 400,
                  fontFamily: "Montserrat",
                  gap: "2px",
                }}
              >
                <FmdGoodIcon sx={{ height: "16px", width: "16px" }} />
                Online
              </Box>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  color: "#575B66",
                  fontSize: "12px",
                  fontWeight: 400,
                  fontFamily: "Montserrat",
                  gap: "4px",
                }}
              >
                <Image src="/DatePicker.svg" height={17} width={17} alt="" />
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    color: "#575B66",
                    fontSize: "12px",
                    fontWeight: 400,
                    fontFamily: "Montserrat",
                  }}
                >
                  {challenge.date}, {challenge.time}
                </Box>
              </Box>
            </Box>
          </Box>
        </ChallengeCard>
      ))}
    </CompetitionContainer>
  );
};

export default Competitions;
