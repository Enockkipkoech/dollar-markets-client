import { Box, styled } from "@mui/material";

export const TrendingContainer = styled(Box)(() => ({
  display: "flex",
}));

export const TrendingWrapper = styled(Box)(() => ({
  display: "flex",
  width: "100%",
  height: "100%",
  fontFamily: "Montserrat",
  padding: "5px 0px",
  // background: "#18181C",
}));

export const TrendingCard = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  borderRadius: "10px",
  // border: "1px solid #CCCCCC",
  gap: "18px",
  padding: "12px 4px",
}));

export const TrendingBox = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",

  ".seemore":{
    fontSize: "12px",
    fontWeight: 400,
    color:"#575B66",
    cursor: "pointer",
    
  }
}));

export const TrendingTitle = styled(Box)(() => ({
  display: "flex",
  color: "#FFFFFF",
  fontWeight: 600,
  fontSize: "14px",
  gap: "3px",
}));

export const TrendingCategory = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
}));

export const CategoryTitle = styled(Box)(() => ({
  display: "flex",
  fontSize: "12px",
  fontWeight: 400,
  gap: "10px",
  color: "#575B66",
".rtitle":{
  fontSize: "16px",
  fontWeight: 400,
  color: "#FFFFFF",
}

}));

export const CategoryText = styled(Box)(() => ({
  fontSize: "14px",
  fontWeight: 600,
  color: "#FFFFFF",
}));
