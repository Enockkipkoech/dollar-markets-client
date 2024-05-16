import DefaultLayout from "@/components/layouts";
import { WhiteButton } from "@/styles/Buttons";
import { CardWhiteTypo, BigWhiteTypo } from "@/styles/Typos";
import { Box, Typography, Button, Grid, Link, Avatar } from "@mui/material";
import Butter from "buttercms";
import React, { useEffect, useState } from "react";

function All() {
  const [posts, setPosts] = useState<any>([]);

  const butter = Butter(process.env.NEXT_PUBLIC_BUTTER_CMS_API_KEY!);
  const getPosts = async () => {
    butter.post.list({ page: 1, page_size: 10 }).then((res) => {
      console.log(res);
      if (res && res.data) {
        console.log("post found ", res.data);
        setPosts(res.data);
      }
    });
  };

  useEffect(() => {
    getPosts();
    console.log("posts ", posts);
  }, [posts.length]);

  return (
    <>
      <DefaultLayout>
        <Box sx={{ width: "90%", margin: "auto", mt: 4 }}>
          <Box sx={{ width: "100%" }}>
            <br />
            <Box
              sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Typography
                sx={{ color: "#0063F5", fontWeight: "500", fontSize: "14px" }}
              >
                Engage
                <br />
                <span style={{ fontSize: "10px" }}>Latest</span>
              </Typography>
              <Typography
                sx={{ color: "#0063F5", fontWeight: "500", fontSize: "14px" }}
              >
                Engage
              </Typography>
            </Box>
            <Box
              sx={{
                width: "100%",
              }}
            >
              {/* map the grid 5 times  */}
              {posts &&
                posts.map((post: any) => (
                  <Grid container>
                    <Grid item xs={2} sx={{ p: 2 }}>
                      <Avatar
                        src={
                          post.featured_image
                            ? post.featured_image
                            : "laptop.svg"
                        }
                      />
                    </Grid>
                    <Grid item xs={7} sx={{ p: 2 }}>
                      <Typography
                        sx={{
                          color: "#415156",
                          fontSize: "14px",
                          fontWeight: "600",
                        }}
                      >
                        {post.title}
                      </Typography>
                      <Typography
                        sx={{
                          color: "#707070",
                          fontSize: "12px",
                          fontWeight: "400",
                        }}
                      >
                        {" "}
                        {post.meta_description}
                      </Typography>
                    </Grid>
                    <Grid item xs={3} sx={{ p: 2 }}>
                      <Link href={`/mmc/guides/${post.slug}`}>
                        <Typography
                          sx={{
                            color: "#0063F5",
                            fontSize: "10px",
                            fontWeight: "400",
                          }}
                        >
                          {" "}
                          Read &gt;{" "}
                        </Typography>
                      </Link>
                    </Grid>
                  </Grid>
                ))}
            </Box>
          </Box>
        </Box>
      </DefaultLayout>
    </>
  );
}

export default All;
