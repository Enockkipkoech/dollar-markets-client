import { Box, BoxProps, styled } from "@mui/material";
import React from "react";

const AvatarGroupContainer = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  "& > *:not(:first-child)": {
    marginLeft: "-100px" // Adjust this value to control the overlap
  }
}));
interface SizeProps extends BoxProps {
  size?: number;
}
const Avatar = styled(Box)<SizeProps>(({ size }) => ({
  width: `${size}px`, // Adjust the size as needed
  height: `${size}px`,
  borderRadius: "50%",
  overflow: "hidden", // Ensure the image is clipped to the circle
  border: "2px solid white", // Border for separation
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
}));

const AvatarImage = styled("img")(() => ({
  width: "100%",
  height: "100%",
  objectFit: "cover" // Ensure the image covers the entire avatar area
}));

const AvatarGroup = ({ avatars, size }) => {
  return (
    <AvatarGroupContainer>    
        <Avatar size={size}>
          <AvatarImage src={avatars} alt="Avatar" />
        </Avatar>
    </AvatarGroupContainer>
  );
};

export default AvatarGroup;
