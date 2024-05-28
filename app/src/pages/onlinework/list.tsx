import ListContentLayout from "@/components/layouts/ListContentLayout";
import { CheckBox } from "@mui/icons-material";
import { Avatar, Box, Typography } from "@mui/material";
import React from "react";
import { useRouter } from "next/router";

function List() {
  const PostItem = () => {
    const router = useRouter();
    return (
      <>
        <Box
          sx={{
            width: "100%",
            margin: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            height: "70px",
            boxShadow:"rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px",
            borderRadius:"6px",
            mt:2
          }}
          onClick={() => router.push("/onlinework")}
        >
          <CheckBox sx={{width:"5%"}} />
          <Avatar sx={{width:"20px", height:"20px"}} src="https://source.unsplash.com/1000x1000/?person"/>
          <Box sx={{ width: "40%" }}><Typography sx={{fontSize:"13px", color:"#3E4C84", fontWeight:"600"}}>How To Master P2P</Typography></Box>
          <Box sx={{width:"20%", height:"25px", borderRadius:"5px", background:"#D4F4D2", display:"flex", alignItems:"center", textAlign:"center"}}>
            <Typography sx={{fontSize:"9px", width:"100%"}}>11 May 2022</Typography>
          </Box>
        </Box>
      </>
    );
  };
  return (
    <ListContentLayout>
      <Box sx={{ width: "90%", margin: "auto" }}>
        <Box sx={{ width: "100%" }}>
          <Typography>5 of 5 posts</Typography>
        </Box>
        <Box sx={{ width: "100%" }}>
          <PostItem />
          <PostItem />
          <PostItem />
          <PostItem />
          <PostItem />

        </Box>
      </Box>
    </ListContentLayout>
  );
}

export default List;
