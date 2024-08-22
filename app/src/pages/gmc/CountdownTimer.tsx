import { Box, styled, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";

const TimerBox = styled(Box)(({}) => ({
  display: "flex",
  alignItems: "center",
  marginTop: "10px",
  gap: "8px",
  flexDirection: "row",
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
    width: "45px",
    fontFamily: "DM Sans",
  },
  "& .separator": {
    display: "flex",
    alignItem: "center",
    color: "#fff",
    fontSize: "20px",
  },
  "& .label": {
    color: "#fff",
    fontSize: "12px",
    textAlign: "center",
    fontFamily: "DM Sans",
  },
}));

const CountdownTimer: React.FC = () => {
  const [time, setTime] = useState<number>(0);

  useEffect(() => {
    // Calculate the target date (1 month from now)
    const targetDate = new Date();
    targetDate.setMonth(targetDate.getMonth() + 1);

    const updateCountdown = () => {
      const now = new Date();
      const timeDiff = targetDate.getTime() - now.getTime();
      const totalSeconds = Math.max(Math.floor(timeDiff / 1000), 0);

      setTime(totalSeconds);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (time: number) => {
    const days = Math.floor(time / (3600 * 24));
    const hours = Math.floor((time % (3600 * 24)) / 3600)
      .toString()
      .padStart(2, "0");
    const minutes = Math.floor((time % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (time % 60).toString().padStart(2, "0");

    return { days, hours, minutes, seconds };
  };

  const { days, hours, minutes, seconds } = formatTime(time);

  return (
    <TimerBox>
      <Box display="flex" flexDirection="column" alignItems="center">
        <Box className="time">{days}</Box>
        <Typography className="label">Days</Typography>
      </Box>
      <Box>
        <Typography className="separator">&#x3a;</Typography>
      </Box>
      <Box display="flex" flexDirection="column" alignItems="center">
        <Box className="time">{hours}</Box>
        <Typography className="label">Hours</Typography>
      </Box>
      <Typography className="separator">:</Typography>
      <Box display="flex" flexDirection="column" alignItems="center">
        <Box className="time">{minutes}</Box>
        <Typography className="label">Minutes</Typography>
      </Box>
      <Typography className="separator">:</Typography>
      <Box display="flex" flexDirection="column" alignItems="center">
        <Box className="time">{seconds}</Box>
        <Typography className="label">Seconds</Typography>
      </Box>
    </TimerBox>
  );
};

export default CountdownTimer;
