import { Box, styled } from "@mui/material";
export const Wrapper = styled(Box)(() => ({
  width: "90%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  padding: "5% 0",
  gap: "15px"
}));

export const RowFlex = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  fontFamily: "Montserrat",
  margin: "15px 0",

  color: "#1E2D7C",
  ".heading": {
    fontWeight: "700",
    fontSize: "18px"
  },
  ".see-text": {
    fontWeight: "400",
    fontSize: "12px",
    cursor: "pointer"
  }
}));
interface CardProps {
  background: string;
}

export const Communitycard = styled(Box)<CardProps>(({ background }) => ({
  minWidth: "157px",
  height: "125px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexDirection: "column",
  color: "#FFFFFF",
  fontFamily: "Montserrat",
  background: background,
  borderRadius: "10px",
  gap: "5px",
  ".sub-text": {
    fontWeight: "700",
    fontSize: "32px"
  },

  ".writers-text": {
    fontWeight: "600",
    fontSize: "13px"
  }
}));
