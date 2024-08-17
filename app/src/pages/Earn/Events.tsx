import DefaultLayout from "@/components/layouts";
import { GuideWrapper } from "@/styles/guides";
import {
  DayImage,
  EventImage,
  EventscardContainer,
  EventsImageCard,
  EventText,
  InviteCard,
} from "@/styles/guides/events-styles";
import {
  GuideContainer,
  GuidesButton,
  GuidesFlex,
  MentorsButton,
} from "@/styles/guides/guides-styles";
import { Avatar, AvatarGroup, Box } from "@mui/material";
import React, { useState } from "react";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import Image from "next/image";
import { SearchBar, SearchBox, SearchIconLeft } from "@/styles/search-styles";
import SearchIcon from "../../../public//guides/search.svg";
import withAuth from "@/wraps/withAuth";
const Events = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const eventsData = [
    {
      image:
        "https://blockchainafrica.co/wp-content/uploads/2022/01/BAC2024-Ticket-Start-Up-Ticket.png",
      name: "Crypto (BLOCKCHAIN AFRICA CONFERENCE 2024)",
      avatar: "/guides/avator.svg",
      date: "11 Nov",
      time: "8:00 Am",
      link: "https://blockchainafrica.co/?ref=afridigest.com",
    },
    {
      image:
        "https://d9hhrg4mnvzow.cloudfront.net/get.knect365.com/post-show-report/0bd85bd7-psr-2023-front-page_10al05w000000000000000.png",
      name: "Africa Tech Festival 2024",
      avatar: "/guides/avator.svg",
      date: "11 Nov",
      time: "8:00 Am",
      link: "https://africatechfestival.com/?ref=afridigest.com",
    },
    {
      image: "https://adfs.africa/img/about%204.svg",
      name: "AFRICA DIGITAL FINANCE SUMMIT 2024",
      avatar: "/guides/avator.svg",
      date: "20 Nov",
      time: "8:00 Am",
      link: "https://adfs.africa/?ref=afridigest.com",
    },
    {
      image:
        "https://aiexpoafrica.com/wp-content/uploads/2017/12/home_wheel.png",
      name: "AI Expo Africa 2024",
      avatar: "/guides/avator.svg",
      date: "31 Oct",
      time: "8:00 Am",
      link: "https://aiexpoafrica.com/?ref=afridigest.com",
    },
    {
      image:
        "https://img.evbuc.com/https%3A%2F%2Fcdn.evbuc.com%2Fimages%2F698489959%2F1983927595473%2F1%2Foriginal.20240216-081316?w=940&auto=format%2Ccompress&q=75&sharp=10&rect=0%2C270%2C1080%2C540&s=b95db69f04ef85b19a874817bee0d6e6",
      name: "Master the Forex Market: Free Trading Class & Interactive Workshop",
      avatar: "/guides/avator.svg",
      date: "5 Aug ",
      time: "11.00 Am",
      link: "https://www.eventbrite.com/e/master-the-forex-market-free-trading-class-interactive-workshop-tickets-841332246397?aff=ebdssbdestsearch",
    },
  ];
  return (
    <DefaultLayout>
      <GuideContainer>
        <GuideWrapper sx={{ gap: "10px" }}>
          <SearchBox sx={{ color: "#9CA3AF" }}>
            <SearchIconLeft
              as={Image}
              src={SearchIcon}
              alt="Search Icon Left"
              width={15}
              height={16}
              sx={{ color: "#9CA3AF" }}
            />
            <SearchBar
              placeholder="Search "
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
              textAlign: "flex-start",
            }}
          >
            Upcoming Events
          </Box>

          {eventsData.slice(0, 3).map((data, index) => (
            <EventscardContainer
              key={index}
              onClick={() => {
                window.open(data.link, "_blank", "noopener,noreferrer");
              }}
            >
              <EventsImageCard backgroundImage={data.image}>
                <EventImage>
                  <DayImage>
                    <span className="date">{data.date}</span>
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
                  textAlign: "flex-start",
                }}
              >
                {data.name}
              </GuidesFlex>
              <EventText>
                <AvatarGroup max={4}>
                  <Avatar alt="Remy Sharp" src="/guides/avator.svg" />
                  <Avatar alt="avatot" src="/guides/oval.svg" />
                  <Avatar alt="Cindy Baker" src="/guides/avator.svg" />
                </AvatarGroup>
                +20 going
              </EventText>
              <GuidesFlex>
                <EventText>
                  <Image
                    src="/guides/map.svg"
                    alt="map"
                    width={16}
                    height={16}
                  />
                  <Box>Physical</Box>
                </EventText>
                <EventText>
                  <AccessTimeIcon sx={{ width: "16px", height: "16px" }} />
                  {data.time}
                </EventText>
              </GuidesFlex>
            </EventscardContainer>
          ))}

          <InviteCard>
            <span className="friendstxt">Invite your friends</span>
            <span className="gifttxt">Get $20 gift box</span>
            <MentorsButton
              sx={{ width: "72px", height: "32px", borderRadius: "5px" }}
            >
              <span className="text">Invite</span>
            </MentorsButton>
          </InviteCard>
          {eventsData.slice(3).map((data, index) => (
            <EventscardContainer
              key={index}
              onClick={() => {
                window.open(data.link, "_blank", "noopener,noreferrer");
              }}
            >
              <EventsImageCard backgroundImage={data.image}>
                <EventImage>
                  <DayImage>
                    <span className="date">{data.date}</span>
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
                  textAlign: "flex-start",
                }}
              >
                {data.name}
              </GuidesFlex>
              <EventText>
                <AvatarGroup max={4}>
                  <Avatar alt="Remy Sharp" src="/guides/avator.svg" />
                  <Avatar alt="avatot" src="/guides/oval.svg" />
                  <Avatar alt="Cindy Baker" src="/guides/avator.svg" />
                </AvatarGroup>
                +20 going
              </EventText>
              <GuidesFlex>
                <EventText>
                  <Image
                    src="/guides/map.svg"
                    alt="map"
                    width={16}
                    height={16}
                  />
                  <Box>Physical</Box>
                </EventText>
                <EventText>
                  <AccessTimeIcon sx={{ width: "16px", height: "16px" }} />
                  {data.time}
                </EventText>
              </GuidesFlex>
            </EventscardContainer>
          ))}
          {/* <EventscardContainer>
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
          </EventscardContainer> */}
        </GuideWrapper>
      </GuideContainer>
    </DefaultLayout>
  );
};

export default withAuth(Events);
