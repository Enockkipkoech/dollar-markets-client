import { Box, styled } from "@mui/material";

interface MainWrapperProps {
  height?: string;
}

export const MainWrapper = styled(Box)<MainWrapperProps>((props) => ({
  height: props.height ? props.height : "calc(100vh - 57px)",
  width: "100%",
  backgroundColor: "#F8F9FA",
  overflowY: "auto",
  overflowX: "hidden",

  //hide scrollbar
  "&::-webkit-scrollbar": {
    display: "none",
  },
}));
