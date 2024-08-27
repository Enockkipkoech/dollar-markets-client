import { Box, Typography } from "@mui/material";
import Image from "next/image";

interface SuccessProps {
  imageSrc: string;
  message: string;
}

const Success: React.FC<SuccessProps> = ({ imageSrc, message }) => {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <Image src={imageSrc} height={60} width={60} alt={message} />
        <Typography sx={{ fontFamily: "DM Sans" }}>{message}</Typography>
      </Box>
    </Box>
  );
};

export default Success;