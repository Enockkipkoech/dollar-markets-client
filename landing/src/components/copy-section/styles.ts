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
}));
export const OverLayer = styled(Box)(() => ({
  position: "absolute",
  top: "0",
  display: "flex",
  width: "100%",
  height: "100%",
  opacity: "0.7",
  zIndex: 2,
  background:
    " linear-gradient(180deg, rgba(28, 31, 31, 0.2) 53.74%, #1C1F1F 100%)",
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
  fontSize: "12px",
  color:" var(--www-bitget-com-nero, #FFF)",
  fontFamily: "Arial",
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

export const CopyBtn = styled(Button)(({ theme }) => ({
  textTransform: 'none',
  display: 'flex',
  width: '90%',
  height: '48px',
  backgroundColor: '#D6FC3E',
  color: '#000000',
  position: 'absolute',
  bottom: '20px',
  borderRadius: '25px',
  fontFamily: 'DM Sans',
  fontWeight: '400',
  fontSize: '16px',
  cursor: 'pointer',
  zIndex: 4,
  margin: '0.5em 0',
  padding: '0.8em 2.2em',
  perspective: '500px',
  transformStyle: 'preserve-3d',
  animation: `${rotateAngle} 6s linear infinite`,
  ':hover': {
    backgroundColor: '#D6FC3E',
    transition: 'background 0.3s 0.1s',
  },
  '::before, ::after': {
    '--z': 0,
    position: 'absolute',
    top: 0,
    left: 0,
    display: 'block',
    content: '""',
    width: '100%',
    height: '100%',
    opacity: 0,
    mixBlendMode: 'inherit',
    borderRadius: 'inherit',
    transformStyle: 'preserve-3d',
    transform: 'translate3d(calc(var(--z) * 0px), calc(var(--z) * 0px), calc(var(--z) * 0px))',
  },
  '::before': {
    backgroundColor: '#D6FC3E',
  },
  '::after': {
    backgroundColor: '#D6FC3E',
  },
  ':hover::before': {
    '--z': 0.04,
    animation: `${translateWobble} 2.2s ease forwards`,
  },
  ':hover::after': {
    '--z': -0.06,
    animation: `${translateWobble} 2.2s ease forwards`,
  },
}));