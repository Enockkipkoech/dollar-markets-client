import { Box, Button, styled } from "@mui/material";
import { keyframes } from "@mui/system";

export const CopySectionContainer = styled(Box)(() => ({
  width: "100%",
  height: "auto",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  position: "relative",
  padding: "20px",
  background: "#151717",
}));

export const CopySectionWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
  height: "auto",
  gap: "20px",
  padding: "20% 0",
}));

export const CopyTitle2 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
  height: "auto",
  gap: "10px",
}));

export const CopyTitle = styled(Box)(() => ({
  width: "100%",
  height: "auto",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "31px",
  color: "#FFFFFF",
  fontFamily: "Arial",
  span: {
    color: "#D6FC3E",
    fontFamily: "Arial",
    fontSize: "31px",
    marginLeft: "10px",
  },
}));

export const Copydot = styled(Box)(() => ({
  width: "100%",
  height: "auto",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "18px",
  color: "#FFF",
  fontFamily: "DM Sans",
  fontWeight: "700",
  textAlign: "center",
}));

export const CopyContent = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  maxWidth: "400px",
}));

export const CopyItem = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
}));

export const CopyNumber = styled(Box)(() => ({
  fontSize: "18px",
  color: "#D6FC3E",
  fontFamily: "DM Sans",
  fontWeight: "700",
  flex: "1",
  textAlign: "center",
}));

export const CopyLabel = styled(Box)(() => ({
  fontSize: "12px",
  color: "#FFFFFF",
  fontFamily: "DM Sans",
  fontWeight: "700",
  textAlign: "center",
  flex: "1",
}));

export const CopyWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
  marginTop: "20px",
}));

export const CopyImage = styled(Box)(() => ({
  position: "absolute",
  display: "flex",
  width: "100%",
  height: "auto",
  alignItems: "center",
  justifyContent: "center",
  opacity: "0.7",
  zIndex: 1,
  bottom: "0",
  img: {
    width: "100%",
    height: "auto",
  },
}));

const glowAnimation = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(214, 252, 62, 0.7);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(214, 252, 62, 0.4);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(214, 252, 62, 0);
  }
`;

export const CopyBtn = styled(Button)(() => ({
  textTransform: "none",
  width: "90%",
  height: "48px",
  backgroundColor: "#D6FC3E",
  color: "#000000",
  position: "absolute",
  bottom: "10px",
  borderRadius: "25px",
  fontFamily: "DM Sans",
  fontWeight: "400",
  fontSize: "16px",
  cursor: "pointer",
  zIndex: 4,
  animation: `${glowAnimation} 2s infinite`,
  transition: "color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease",
  "&:hover": {
    backgroundColor: "#D6FC3E",
  },
}));

export const CopyCard = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  height: "170px",
  padding: "20px",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#1E2027",
  borderRadius: "8px",
  marginTop: "10px",
  backgroundImage: "url('/bgc.svg')",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  backgroundSize: "contain",
}));

export const InviteCard = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  padding: "20px",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#212126",
  borderRadius: "10px",
  marginTop: "10px",
}));

export const CopyGrid = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
}));

export const CopyGrid1 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  color: "#FFFFFF",
  fontFamily: "DM Sans",
  textAlign: "left",
  h1: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#D6FC3E",
    width: "70%",
  },
  span: {
    fontSize: "12px",
    fontFamily: "Poppins",
    fontWeight: "400",
    color: "#FFFFFF",
    width: "80%",
  },
}));

export const InviteGrid1 = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "7px",
  color: "#FFFFFF",
  fontFamily: "DM Sans",
  textAlign: "left",
  h1: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#FFF",
  },
  span: {
    fontSize: "13px",
    fontFamily: "DM Sans",
    fontWeight: "400",
    color: "#575B66",
    width: "100%",
  },
}));

export const CopyGrid2 = styled(Box)(() => ({
  display: "flex",
}));

export const InviteBtn = styled(Button)(() => ({
  textTransform: "none",
  width: "40%",
  height: "32px",
  backgroundColor: "#D6FC3E",
  color: "#131316",
  borderRadius: "5px",
  fontFamily: "DM Sans",
  fontWeight: "400",
  fontSize: "12px",
  cursor: "pointer",
  marginTop: "10px",
  "&:hover": {
    backgroundColor: "#D6FC3E",
  },
}));

export const CarouselCustomDotsContainer = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  position: "absolute",
  left: "50%",
  transform: "translateX(-50%)",
  bottom: "5px",
  zIndex: 2,

  ".carousel_customDots__button": {
    padding: "5px 2.5px",
    cursor: "pointer",
  },
  ".carousel_customDots": {
    position: "relative",
    display: "flex",
    height: "1.739px",
    width: "20px",
    background: "var(--Grayscale-500, #A6A6A6)",
    borderRadius: "2px",
    margin: "0 5px",
    "&.active": {
      background: "var(--White-01, #FFF)",
    },
  },
}));

interface CarouselItemProps {
  backgroundImage?: string;
}

export const CarouselItem = styled(Box)<CarouselItemProps>((props) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: "100%",
  height: "auto",
  backgroundSize: "contain",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  borderRadius: "8px",

  ".carouselContent": {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "inherit",
    width: "100%",
    height: "100%",
  },
}));
