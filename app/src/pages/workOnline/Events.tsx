import DefaultLayout from "@/components/layouts";
import { GuideWrapper } from "@/styles/guides";
import {
  DayImage,
  EventImage,
  EventscardContainer,
  EventsImageCard,
  EventText,
  InviteCard
} from "@/styles/guides/events-styles";
import {
  GuideContainer,
  GuidesButton,
  GuidesFlex,
  MentorsButton
} from "@/styles/guides/guides-styles";
import { Avatar, AvatarGroup, Box } from "@mui/material";
import React, { useState } from "react";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Image from "next/image";
import { SearchBar, SearchBox, SearchIconLeft, SearchIconRight } from "@/styles/search-styles";
import SearchIcon from "../../../public/searchIcon.svg";
import SearchBarIcon from "../../../public/searchBarIcon.svg";
const Events = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <DefaultLayout>
      <GuideContainer>
        <GuideWrapper sx={{ gap: "10px" }}>
        <SearchBox sx={{color:"#9CA3AF"}}>
          <SearchIconLeft
            as={Image}
            src={SearchIcon}
            alt="Search Icon Left"
            width={24}
            height={24}
            sx={{color:"#9CA3AF"}}
          />
          <SearchBar
            placeholder="Search here..."
            value={searchQuery}
            // onChange={handleSearchChange}
          />
        
        </SearchBox>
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
                  <span className="date">19 June</span>
                </DayImage>
                <DayImage>
                  <BookmarkBorderIcon sx={{ cursor: "pointer" }} />
                </DayImage>
              </EventImage>
            </EventsImageCard>
            <GuidesFlex
              sx={{
                width: "100%",
                color: "#FFFFFF",
                fontSize: "18px",
                fontWeight: "400",
                textAlign: "flex-start"
              }}
            >
              Drop shipping Basics
            </GuidesFlex>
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

          <EventscardContainer>
            <EventsImageCard backgroundImage={"/guides/boy.png"}>
              <EventImage>
                <DayImage>
                  <span className="date">19 June</span>
                </DayImage>
                <DayImage>
                  <BookmarkBorderIcon sx={{ cursor: "pointer" }} />
                </DayImage>
              </EventImage>
            </EventsImageCard>
            <GuidesFlex>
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
              <GuidesButton>
                <Box className="text">Book Now</Box>
                <Image
                  src="/guides/Arrowupright.svg"
                  alt="buttton txt"
                  width={14}
                  height={14}
                />
              </GuidesButton>
            </GuidesFlex>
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
          <InviteCard>
            <span className="friendstxt">Invite your friends</span>
            <span className="gifttxt">Get $20 gift box</span>
            <MentorsButton sx={{width:"72px",height:"32px",borderRadius:"5px" }}>
              <span className="text">Invite</span>
            </MentorsButton>
          </InviteCard>
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default Events;
