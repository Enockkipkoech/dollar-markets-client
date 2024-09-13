import { Box, styled } from "@mui/material";
import Image from "next/image";
import React from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const Countries = () => {
  const data = [
    { image: "/ke.png", name: "Kenya", link: "" },
    { image: "/UG.png", name: "Uganda", link: "" },
    { image: "/nigeria.png", name: "Nigeria", link: "" },
    { image: "/tz.png", name: "Tanzania", link: "" },
    { image: "/rw.png", name: "Rwanda", link: "" },
    { image: "/GH.png", name: "Ghana", link: "" }
  ];
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        gap: "1rem"
      }}
    >
      {data.map((items) => (
        <Container id={items.name}>
          <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Image src={items.image} alt={items.name} width={40} height={40} />
            <Box sx={{ color: "#FFFFFF", fontSize: "14px", fontWeight: "400" }}>
              {items.name}
            </Box>
          </Box>
          <ArrowForwardIosIcon style={{ color: "#575B66" }} />
        </Container>
      ))}
    </Box>
  );
};

export default Countries;

const Container = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  width: "100%",
  height: "auto",
  borderRadius: "15px",
  padding: "15px",
  background: "#1C1C21",
  cursor: "pointer"
}));
