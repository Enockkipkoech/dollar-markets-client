import React from "react";
import { Box, styled } from "@mui/material";

interface CardProps {
  backgroundImage: string;
  mainText: string;
  meetupText: string;
  attendanceText: string;
  image: string;
  attendance: number;
  icon?: string;
}

export const ContainerWrapper = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  justifyContent: "start",
  alignItems: "center",
  // flexDirection: "column",
  flexWrap: "wrap",  
  gap: "4px"
}));

export const Container = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "start",
  gap: "15px",
  overflowX: "scroll",
  padding: "0 0 5% 0",
  "&::-webkit-scrollbar": {
    display: "none"
  }
}));

const CardContainer = styled(Box)<{ backgroundImage: string }>(
  ({ backgroundImage }) => ({
    minWidth: "155px",
    height: "200px",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    flexDirection: "column",
    borderRadius: "12px",
    paddingBottom: "20px",
    gap: "5px",
    fontFamily: "Montserrat",
    color: "#FFFFFF",
    background: `
    linear-gradient(
      180deg, 
      rgba(255, 255, 255, 0) 0%, 
      rgba(25, 29, 49, 0.4) 47.92%, 
      rgba(25, 29, 49, 0.9) 79.17%
    ), 
    url(${backgroundImage}) no-repeat center/cover
  `,
    span: {
      fontSize: "13px",
      fontWeight: "600"
    },
    ".meetup-text": {
      fontSize: "10px",
      fontWeight: "600"
    },
    ".attendance-text": {
      fontSize: "10px",
      fontWeight: "300"
    }
  })
);

export const FlexRow = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "5px"
}));

const CommonCard: React.FC<CardProps> = ({
  backgroundImage,
  mainText,
  meetupText,
  attendanceText,
  image,
  attendance,
  icon
}) => {
  return (
    <CardContainer backgroundImage={backgroundImage}>
      <FlexRow>
        {icon && (
          <img
            src={icon}
            alt="icon"
            style={{ width: "11px", height: "11px" }}
          />
        )}
        <span>{mainText}</span>
      </FlexRow>
      <span className="meetup-text">{meetupText}</span>
      <FlexRow>
        <img src={image} alt="img" style={{ width: "11px", height: "10px" }} />
        <span className="attendance-text">{attendance}</span>
        <span className="attendance-text">{attendanceText}</span>
      </FlexRow>
    </CardContainer>
  );
};

export default CommonCard;
