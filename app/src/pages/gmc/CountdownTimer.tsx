import { Box, styled, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";

const TimerBox = styled(Box)(({}) => ({
  display: "flex",
  alignItems: "center",
  marginTop: "10px",
  gap: "8px",
  "& .time": {
    backgroundColor: "#fff",
    color: "#001858",
    padding: "8px 12px",
    borderRadius: "8px",
    fontWeight: "bold",
    fontSize: "17px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "40px"
  },
  "& .separator": {
    color: "#fff",
    fontSize: "20px"
  }
}));

const CountdownTimer: React.FC<{ initialTime: number }> = ({ initialTime }) => {
  const [time, setTime] = useState(initialTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (time: number) => {
    const hours = Math.floor(time / 3600)
      .toString()
      .padStart(2, "0");
    const minutes = Math.floor((time % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (time % 60).toString().padStart(2, "0");
    return { hours, minutes, seconds };
  };

  const { hours, minutes, seconds } = formatTime(time);
  return (
    <TimerBox>
      <Box className="time">{hours}</Box>
      <Typography className="separator">:</Typography>
      <Box className="time">{minutes}</Box>
      <Typography className="separator">:</Typography>
      <Box className="time">{seconds}</Box>
    </TimerBox>
  );
};

export default CountdownTimer;
