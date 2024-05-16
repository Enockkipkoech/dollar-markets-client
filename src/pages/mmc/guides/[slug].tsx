import DefaultLayout from "@/components/layouts";
import { Box, Typography, styled } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Butter from "buttercms";

export const CategoryTitle = styled(Typography)({
  fontSize: "23px",
  fontWeight: "500",
  color: "#0063F5",
  marginBottom: "20px",
  lineHeight: "30px",
});
export const ArticleCategoryDescription = styled(Typography)({
  fontSize: "12px",
  fontWeight: "400",
  color: "#393939",
  lineHeight: "20px",
});
export const SubTitle = styled(Typography)({
  fontSize: "14px",
  fontWeight: "500",
  color: "#415156",
  lineHeight: "20px",
});
function Guide() {
  const [post, setPost] = useState<any>(null);

  const router = useRouter();
  const { slug } = router.query;

  const butter = Butter(process.env.NEXT_PUBLIC_BUTTER_CMS_API_KEY!);

  const getPostBySlug = async (slug: string) => {
    butter.post
      .retrieve(slug)
      .then((res) => {
        console.log(res);
        if (res && res.data) {
          console.log("Post ", res);
          setPost(res.data);
        }
      })
      .catch((err) => {
        console.log("Error ", err);
      });
  };

  console.log("slug ", slug, post);

  useEffect(() => {
    if (slug) {
      getPostBySlug(slug as string);
    }
  }, [slug]);

  if (!post) {
    return null;
  }

  return (
    <>
      <DefaultLayout pageTitle="Articles">
        <Box sx={{ width: "90%", m: "auto" }}>
          <Box sx={{ width: "100%" }}>
            <br />
            <CategoryTitle>{post.title}</CategoryTitle>
            <ArticleCategoryDescription>
              {post.meta_description}
            </ArticleCategoryDescription>
            <br />
            <hr />
            <br />
            <br />
            <ArticleCategoryDescription>
              {post.summary}
            </ArticleCategoryDescription>
            <br />
            <Box sx={{ textAlign: "center" }}>
              <img
                src={post.featured_image ? post.featured_image : "/mic.svg"}
                alt="profile"
                style={{ width: "100%" }}
              />
            </Box>
            <br />
          </Box>
        </Box>
      </DefaultLayout>
    </>
  );
}

export default Guide;
