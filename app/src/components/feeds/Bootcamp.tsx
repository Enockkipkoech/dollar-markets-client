import React from "react";
import { useRouter } from "next/router";
import { Box } from "@mui/material";
import CommonCard from "../mmcCard/CommonCard";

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
      <CommonCard
        backgroundImage={item.backgroundImage}
        mainText={item.mainText}
        meetupText={item.meetupText}
        image={item.image}
        attendance={item.attendance}
        attendanceText={item.attendanceText}
        icon={item.icon}
      />
    </div>
  );
};

export default Bootcamp;
