import { Box, Typography, styled } from "@mui/material";
import Image from "next/image";

export const SquadContainer = styled(Box)(() => ({
  heigh: "100%",
  width: "100%",
}));

export const SquadWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
}));

export const SquadLabel = styled(Box)(() => ({
  backgroundImage: "url('/Bitcoin.png')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  height: "175px",
  width: "100%",
}));

export const SquadDetails = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  padding: "15px",
  gap: "1rem",
}));
export const SquadTopic = styled(Box)(() => ({
  display: "flex",
  fontWeight: 700,
  fontSize: "18px",
  fontFamily: "Montserrat",
}));

export const SquadData = styled(Box)(() => ({
  display: "flex",
  gap: "14px",
  justifyContent: "center",
  alignItems: "center",
}));

export const SquadText = styled(Box)(() => ({
  fontWeight: 400,
  fontSize: "14px",
  color: "#fff",
  fontFamily: "Montserrat",
  lineHeight: "18px",
}));

export const SquadTabs = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "16px",
  marginBottom: "3rem",
  padding: "1px 15px",
}));

export const SquadTab = styled(Box)(() => ({
  display: "flex",
  gap: "16px",
  overflowX: "auto",
}));

export const ProfileImageWrapper = styled(Box)({
  position: "absolute",
  bottom: "-50px",
  width: "100px",
  height: "100px",
  borderRadius: "50%",
  overflow: "hidden",
  border: "6px solid #212126",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
});

export const ProfileImage = styled(Image)({
  width: "100%",
  height: "auto",
});

export const ProfileSocials = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  alignItems: "flex-start",
  color: "#575B66",
  width: "100%",
  gap: "1rem"
}));

export const SocialContainer = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  marginBottom: 2,
  gap: "3px",
}));

export const ProfileSocialsText = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "12px",
  fontFamily: "Montserrat",
}));
