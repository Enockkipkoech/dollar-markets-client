import React from "react";
import { useRouter } from "next/router";
import { Box } from "@mui/material";
import CommonCard, {
  EngagementContainer,
  EngagementText,
  HackathonCard,
  HackathonCardContainer,
  ImageContainer,
  TextContainer,
  Wrapper
} from "../mmcCard/CommonCard";

export const Bootcamp = ({ item }) => {
  const router = useRouter();

  const handleCardClick = () => {
    router.push({
      pathname: "/feed/singleFeed",
      query: { ...item }
    });
  };

  return (
    <div onClick={handleCardClick}>
      <HackathonCardContainer>
        <Wrapper>
          <ImageContainer backgroundImage={item.backgroundImage} sx={{border:"1px solid red"}} />
          <TextContainer>
            <Box sx={{ fontSize: "14px", fontWeight: "600", color: "#212124" }}>
              {item.mainText}
            </Box>
            <Box sx={{ fontSize: "11px", fontWeight: "500", color: "#212124" }}>
              {item.meetupText}
            </Box>
            <EngagementContainer>
              <EngagementText>
                <span>{item.timeAgo}</span>
                <img
                  src={item.icon}
                  alt="icon"
                  style={{ width: "14px", height: "14px" }}
                />
                <span>
                  {item.attendance} {item.attendanceText}
                </span>
              </EngagementText>
            </EngagementContainer>
          </TextContainer>
        </Wrapper>
      </HackathonCardContainer>
    </div>
  );
};

export default Bootcamp;
