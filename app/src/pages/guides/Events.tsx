import DefaultLayout from "@/components/layouts";
import { GuideWrapper } from "@/styles/guides";
import {
  DayImage,
  EventImage,
  EventscardContainer,
  EventsImageCard,
  EventText
} from "@/styles/guides/events-styles";
import { GuideContainer, GuidesFlex } from "@/styles/guides/guides-styles";
import { Avatar, AvatarGroup, Box } from "@mui/material";
import React from "react";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Image from "next/image";

const Events = () => {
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
              textAlign: "flex-start"
            }}
          >
            Upcoming Events
          </Box>
          <EventscardContainer>
            <EventsImageCard backgroundImage={"/guides/boy.png"}>
              <EventImage>
                <DayImage>
                  <span className="date">June 19</span>
                </DayImage>
                <DayImage>
                  <BookmarkBorderIcon sx={{ cursor: "pointer" }} />
                </DayImage>
              </EventImage>
            </EventsImageCard>
            <Box
              sx={{
                width: "100%",
                color: "#FFFFFF",
                fontSize: "18px",
                fontWeight: "400",
                textAlign: "flex-start"
              }}
            >
              Drop shipping Basics
            </Box>
            <EventText>
              <AvatarGroup max={4}>
                <Avatar alt="Remy Sharp" src="/guides/avator.svg" />
                <Avatar alt="avatot" src="/guides/avator.svg" />
                <Avatar alt="Cindy Baker" src="/guides/avator.svg" />
                <Avatar alt="Agnes Walker" src="/guides/avator.svg" />
              </AvatarGroup>
              +20 going
            </EventText>
            <GuidesFlex>
              <EventText>
                <Image src="/guides/map.svg" alt="map" width={16} height={16} />
                <Box>Online</Box>
              </EventText>
              <EventText>
                <AccessTimeIcon sx={{ width: "16px", height: "16px" }} />
                8:00 Pm
              </EventText>
            </GuidesFlex>
          </EventscardContainer>
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default Events;
