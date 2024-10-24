import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Typography,
  styled,
} from "@mui/material";
import Image from "next/image";

export const SquadContainer = styled(Box)(() => ({
  height: "100%",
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
  fontFamily: "DM Sans",
  padding: "14px 0 5px 0",
}));

export const SquadData = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  width: "100%",
}));

export const SquadText = styled(Box)(() => ({
  fontWeight: 400,
  fontSize: "14px",
  color: "#fff",
  fontFamily: "DM Sans",

  lineHeight: "18px",
}));

export const SquadTabs = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "16px",
  marginBottom: "3rem",
  padding: "10px 15px",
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
  gap: "1rem",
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
  fontFamily: "DM Sans",
}));

export const HackContainer = styled(Box)(() => ({
  width: "100%",
  padding: "2rem 15px",
}));

export const HackWrapper = styled(Box)(() => ({
  background: "#18181C",
  borderRadius: "8px",
  padding: "2.5rem 14px",
}));

export const HackTitle = styled(Box)(() => ({
  fontSize: "18px",
  fontWeight: 700,
  fontFamily: "DM Sans",

  paddingBottom: "1.5rem",
}));
export const HackText = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "12px",
  fontFamily: "DM Sans",
}));

export const HackDetails = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "1rem",
}));

export const HackTimer = styled(Box)(() => ({
  display: "flex",
  gap: "1.5rem",
  background: "#212126",
  borderRadius: "8px",
  padding: "2.5rem 16px",
  width: "100%",
  justifyContent: "center",
  alignItems: "center",
  fontFamily: "DM Sans",
}));

export const TimerNumber = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  fontWeight: 500,
  fontSize: "36px",
  lineHeight: "57.6px",
}));

export const TimerText = styled(Typography)(() => ({
  fontWeight: 500,
  fontSize: "12px",
  lineHeight: "19.6px",
  fontFamily: "DM Sans",
}));

export const HackBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "2px",
  background: "#212126",
  borderRadius: "8px",
  padding: "12px 16px",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
}));

export const HackBtn = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  border: "1px solid #575B66",
  borderRadius: "3px",
  height: "32px",
  color: "#575B66",
  fontWeight: 400,
  fontSize: "12px",
  fontFamily: "DM Sans",

  cursor: "pointer",
}));

export const MenuLinks = styled(MenuItem)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontSize: "12px",
  fontWeight: "400",
  fontFamily: "DM Sans",
  width: "150px",
  cursor: "pointer",
  "&.Mui-selected, &:hover": {
    color: "#D6FC3E",
  },
}));

export const CustomDialog = styled(Dialog)(() => ({
  "& .MuiDialog-paper": {
    backgroundColor: "#212126",
    color: "#fff",
    borderRadius: "12px",
    padding: "10px 3.5rem",
    width: "auto",
    // border: "1px solid #D6FC3E"
  },
}));

export const CustomDialogTitle = styled(DialogTitle)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  fontSize: "1.2rem",
  fontWeight: "500",
  fontFamily: "DM Sans",
}));

export const CustomDialogContent = styled(DialogContent)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "2rem",
  // padding: "2rem 15px",
}));

export const CustomDialogActions = styled(DialogActions)(() => ({
  justifyContent: "center",
  padding: "10px",
}));

export const StatsCard = styled(Box)(() => ({
  display: "flex",
  // gap: "14px",
  // justifyContent: "center",
  // alignItems: "center",
}));

export const SelectedEmoji = styled(Box)(() => ({
  display: "flex",
  flexWrap: "wrap",
  background: "#212126",
  gap: "5px",
  maxWidth: "200px",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: "20px",
}));

export const TypeNum = styled(Typography)(() => ({
  fontSize: "11px",
  fontFamily: "DM Sans",
}));

export const CompetitionContainer = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  gap: "2rem",
}));

export const CompeCard = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  background: "#212126",
  borderRadius: "8px",
  padding: "1rem",
  marginTop: "10px",
  width: "100%",
}));

export const CompTitle = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "1rem",
  fontFamily: "DM Sans",
}));

export const CompSub = styled(CompTitle)(() => ({
  fontSize: "13px",
  color: "#484D70",
}));

export const CompBtn = styled(Button)(() => ({
  textTransform: "none",
  background: "#D6FC3E",
  borderRadius: "6px",
  color: "#000",
  fontFamily: "DM Sans",
  width: "90px",
  fontSize: "12px",
  fontWeight: "500",

  "&:hover": {
    background: "#D6FC3E",
  },

  ":disabled": {
    background: "#D6FC3E99",
    color: "#00000090",
  },
}));

export const ChallengeCard = styled(Box)(() => ({
  display: "flex",
  background: "#18181C",
  flexDirection: "column",
  borderRadius: "8px",
}));

export const ChallengeBtn = styled(Box)(() => ({
  display: "flex",
  border: "1px solid #fff",
  borderRadius: "5px",
  alignItems: "center",
  padding: "1px 15px",
  fontSize: "12px",
  fontWeight: 400,
  gap: "12px",
  fontFamily: "DM Sans",
  height: "32px",
  cursor: "pointer",
  marginTop: "10px",
}));
