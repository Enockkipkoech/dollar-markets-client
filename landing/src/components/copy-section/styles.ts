import { Box, Button, styled } from "@mui/material";
import { keyframes } from '@mui/system';

export const CopySectionContainer = styled(Box)(() => ({
  width: "100%",
  height: "669px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  position: "relative",
  padding: "20px",
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: "url('/BG2.svg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    opacity: 2,
    zIndex: -1,
  },
}));

export const MovingBackground = styled(Box)(() => ({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundImage: "url('/BG2.svg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  opacity: 2,
  zIndex: -1,
  background:
  "linear-gradient(180deg, rgba(28, 31, 31, 0.2) 53.74%, #1C1F1F 100%)",
  animation: "moveBackground 20s linear infinite",
  '@keyframes moveBackground': {
    '0%': {
      backgroundPosition: '0% 0%',
    },
    '100%': {
      backgroundPosition: '100% 100%',
    },
  },
}));


export const OverLayer = styled(Box)(() => ({
  position: "absolute",
  top: "0",
  display: "flex",
  width: "100%",
  height: "100%",
  opacity: "0.7",
  zIndex: 2,
  // background:
  //   "linear-gradient(180deg, rgba(28, 31, 31, 0.2) 53.74%, #1C1F1F 100%)",
}));

export const CopySectionWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  width: "100%",
  height: "669px",
  gap: "20px",
  padding: "15% 0",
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
  h2: {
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
  color:"#FFF",
  fontFamily: "DM Sans",
  fontWeight: "700",
  textAlign: "center",

  h2: {
    color: "#D6FC3E",
    fontFamily: "Arial",
  },
}));

export const CopyContent = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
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
}));

export const CopyLabel = styled(Box)(() => ({
  fontSize: "12px",
  color: "#FFFFFF",
  fontFamily: "DM Sans",
  fontWeight: "700",
}));

export const CopyWrapper = styled(Box)(() => ({
  display: "flex",
  flexDirection: "row",
  width: "100%",
  height: "auto",
  justifyContent: "space-around",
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

const rotateAngle = keyframes`
  0% {
    transform: rotateY(0deg) rotateX(10deg);
    animation-timing-function: cubic-bezier(0.61, 1, 0.88, 1);
  }
  25% {
    transform: rotateY(20deg) rotateX(10deg);
  }
  50% {
    transform: rotateY(0deg) rotateX(10deg);
    animation-timing-function: cubic-bezier(0.61, 1, 0.88, 1);
  }
  75% {
    transform: rotateY(-20deg) rotateX(10deg);
  }
  100% {
    transform: rotateY(0deg) rotateX(10deg);
  }
`;

const translateWobble = keyframes`
  0% {
    opacity: 0;
    transform: translate3d(calc(var(--z) * 0px), calc(var(--z) * 0px), calc(var(--z) * 0px));
  }
  16% {
    transform: translate3d(calc(var(--z) * 160px), calc(var(--z) * 160px), calc(var(--z) * 160px));
  }
  28% {
    opacity: 1;
    transform: translate3d(calc(var(--z) * 70px), calc(var(--z) * 70px), calc(var(--z) * 70px));
  }
  44% {
    transform: translate3d(calc(var(--z) * 130px), calc(var(--z) * 130px), calc(var(--z) * 130px));
  }
  59% {
    transform: translate3d(calc(var(--z) * 85px), calc(var(--z) * 85px), calc(var(--z) * 85px));
  }
  73% {
    transform: translate3d(calc(var(--z) * 110px), calc(var(--z) * 110px), calc(var(--z) * 110px));
  }
  88% {
    opacity: 1;
    transform: translate3d(calc(var(--z) * 90px), calc(var(--z) * 90px), calc(var(--z) * 90px));
  }
  100% {
    opacity: 1;
    transform: translate3d(calc(var(--z) * 100px), calc(var(--z) * 100px), calc(var(--z) * 100px));
  }
`;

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
  background: "linear-gradient(to right, #D6FC3E, #D6FC3E)",
  color: "#000000",
  position: "absolute",
  bottom: "20px",
  borderRadius: "25px",
  fontFamily: "DM Sans",
  fontWeight: "400",
  fontSize: "16px",
  cursor: "pointer",
  zIndex: 4,
  animation: `${glowAnimation} 2s infinite`,
  transition: "color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease",
}));