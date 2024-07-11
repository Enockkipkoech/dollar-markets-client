import { Box, BoxProps, Button, styled } from "@mui/material";

export const OnlineWorkContainer = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  gap: "15px",
  width: "100%",
  height: "auto",
  fontFamily: "DM Sans",
  background: "inherit",

  ".heading": {
    width: "100%",
    textAlign: "start",
    fontSize: "18px",
    fontWeight: "400",
    color: "#FFFFFF",
  },
  ".seemore": {
    minWidth: "53px",
    fontSize: "12px",
    fontWeight: "400",
    color: "#575B66",
  },
}));

export const OnlineWorkWrapper = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  background: "#18181C",
  borderRadius: "8px",
  padding: "10px 8px",
  gap: "8px",
}));

export const WorkGuidesCard = styled(Box)(() => ({
  minWidth: "150px",
  minHeight: "167px",
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  background: "#212126",
  borderRadius: "8px",

  ".title": {
    // display: 'flex',
    // minWidth: '65px',
    fontSize: "16px",
    fontWeight: "400",
    color: "#FFFFFF",
  },

  ".text": {
    fontSize: "12px",
    fontWeight: "400",
    color: "#575B66",
  },
  ".time": {
    fontSize: "8px",
    fontWeight: "400",
    color: "#575B66",
  },
}));

interface ImgContainerProps extends BoxProps {
  bgImage?: string;
}
export const WorkImgContainer = styled(Box)<ImgContainerProps>(
  ({ bgImage }) => ({
    display: "flex",
    gap: "20px",
    backgroundImage: `url(${bgImage || "/default.png"})`, // Use the prop or a default value
    backgroundSize: "cover",
    backgroundPosition: "center",
    width: "100%",
    height: "60px",
    borderRadius: "8px 8px 0 0",
  })
);

export const BlogsImgContainer = styled(Box)<ImgContainerProps>(
  ({ bgImage }) => ({
    display: "flex",
    gap: "20px",
    backgroundImage: `url(${bgImage || "/default.png"})`, // Use the prop or a default value
    backgroundSize: "cover",
    backgroundPosition: "center",
    width: "100%",
    height: "83px",
    borderRadius: "8px 8px 0 0",
  })
);

export const BestWrapper = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  alignItems: "center",
  justifyContent: "space-between",
  borderRadius: "8px",
  gap: "4px",
  background: "#212126",
  padding: "12px",

  " .writer": {
    color: "#575B66",
    fontSize: "12px",
    fontWeight: "500",
  },
  ".content": {
    color: "#FFFFFF",
    fontSize: "14px",
    fontWeight: "600",
  },
}));

export const BestButton = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "51px",
  height: "20px",
  border: "1px solid #575B66",
  borderRadius: "3px",
  fontSize: "12px",
  fontWeight: "400",
  cursor: "pointer",
  // color: '#575B66',
}));

export const OnlineWorkColumn = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "4px",
}));

export const Blogscard = styled(Box)(() => ({
  minWidth: "167px",
  height: "183px",
  display: "flex",
  alignItems: "flex-start",
  flexDirection: "column",
  background: "#212126",
  borderRadius: "8px",
  padding: "0 0 0 10px",
  

  ".title": {
    // display: 'flex',
    // minWidth: '65px',
    fontSize: "12px",
    fontWeight: "400",
    color: "#575B66",
  },

  ".text": {
    display: "flex",
    maxWidth: "150px",
    fontSize: "14px",
    fontWeight: "700",
    color: "#FFFFFF",
  },
  ".share": {
    fontSize: "8px",
    fontWeight: "400",
    color: "#575B66",
  },
  ".desc":{
    fontSize: "12px",
    fontWeight: "400",
    color: "#FFFFFF",
  }
}));
