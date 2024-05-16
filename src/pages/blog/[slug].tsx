import React, { useState, useEffect } from "react";
import Butter from "buttercms";
import { Grid, Avatar, Typography, Link } from "@mui/material";
import NextLink from "next/link"; // Use NextLink for cleaner routing
import { useRouter } from "next/router";

const Blog = () => {
  const router = useRouter();
  const { slug } = router.query;
  console.log(slug);
  const [post, setPost] = useState<any>(null);
  const butter = Butter(process.env.NEXT_PUBLIC_BUTTER_CMS_API_KEY!);

  const fetchPost = async () => {
    try {
      if (!slug) return;
      const data = await butter.page.retrieve("*", `${slug}`);
      console.log(data);
      // setPost(data);
    } catch (error) {
      console.error("Error fetching post:", error); // Handle errors gracefully
    }
  };

  // Replace "example-slug" with the actual slug value
  useEffect(() => {
    fetchPost();
  }, []);

  if (post) {
    return (
      <div
        style={{
          width: "100%",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        Loading...
      </div>
    );
  }

  return (
    <div>
      <Grid container>
        <Grid item xs={2} sx={{ p: 2 }}>
          <Avatar
            src={post?.featured_image ? post.featured_image : "laptop.svg"}
          />
        </Grid>
        <Grid item xs={7} sx={{ p: 2 }}>
          <Typography
            sx={{
              color: "#415156",
              fontSize: "14px",
              fontWeight: "600"
            }}
          >
            {post?.title}
          </Typography>
          <Typography
            sx={{
              color: "#707070",
              fontSize: "12px",
              fontWeight: "400"
            }}
          >
            {post?.meta_description}
          </Typography>
        </Grid>
        <Grid item xs={3} sx={{ p: 2 }}></Grid>
      </Grid>
    </div>
  );
};

export default Blog;
