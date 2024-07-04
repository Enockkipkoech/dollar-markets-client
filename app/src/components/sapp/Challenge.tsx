import React from "react";
import {
  HackBox,
  HackBtn,
  HackContainer,
  HackDetails,
  HackText,
  HackTimer,
  HackTitle,
  HackWrapper,
  SquadContainer,
  SquadLabel,
  SquadWrapper,
  TimerNumber,
  TimerText,
} from "@/styles/sapp-styles/miniApp-styles";
import { Box, Typography } from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import GroupIcon from "@mui/icons-material/Group";

const Challenge = () => {
  return (
    <SquadContainer>
      <SquadWrapper>
        <SquadLabel />
        <HackContainer>
          <HackWrapper>
            <HackTitle>Delano Trading Challenge</HackTitle>
            <Box sx={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <HackText>
                Participate in the Delano Trade-off. Sign Up Now!
              </HackText>
              <HackText>Competition Ends in:</HackText>
              <HackDetails>
                <HackTimer>
                  <TimerNumber>
                    48 <TimerText>Hours</TimerText>
                  </TimerNumber>
                  <span
                    style={{
                      fontSize: "36px",
                      paddingBottom: "1rem",
                      fontWeight: 500,
                    }}
                  >
                    :
                  </span>
                  <TimerNumber>
                    13 <TimerText>Minutes</TimerText>{" "}
                  </TimerNumber>
                  <span
                    style={{
                      fontSize: "36px",
                      paddingBottom: "1rem",
                      fontWeight: 500,
                    }}
                  >
                    :
                  </span>
                  <TimerNumber>
                    25
                    <TimerText>Seconds</TimerText>
                  </TimerNumber>
                </HackTimer>
                <Box
                  sx={{
                    display: "flex",
                    gap: "1rem",
                    fontFamily: "Montserrat",
                  }}
                >
                  <HackBox>
                    {" "}
                    <Box>
                      <EmojiEventsIcon sx={{ height: 30, width: 30 }} />
                    </Box>{" "}
                    <span
                      style={{
                        color: "#6B7280",
                        fontWeight: 700,
                        fontSize: "12px",
                      }}
                    >
                      5000 USDT
                    </span>{" "}
                  </HackBox>
                  <HackBox>
                    {" "}
                    <Box>
                      <GroupIcon sx={{ height: 30, width: 30 }} />{" "}
                    </Box>{" "}
                    <span
                      style={{
                        color: "#6B7280",
                        fontWeight: 700,
                        fontSize: "12px",
                      }}
                    >
                      45
                    </span>{" "}
                  </HackBox>
                </Box>
                <HackBtn>Join</HackBtn>
              </HackDetails>
            </Box>
          </HackWrapper>
        </HackContainer>
      </SquadWrapper>
    </SquadContainer>
  );
};

export default Challenge;
