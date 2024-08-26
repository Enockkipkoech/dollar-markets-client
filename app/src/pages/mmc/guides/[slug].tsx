import DefaultLayout from "@/components/layouts";
import { Box, Typography, styled } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { GuideWrapper } from "@/styles/guides";
// import Butter from "buttercms";
import toast from "react-hot-toast";
import withAuth from "@/wraps/withAuth";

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

export const h2Style = styled(Typography)({
  fontSize: "18px",
  fontWeight: "500",
  color: "#0063F5",
  lineHeight: "30px",
});

function Guide() {
  const [post, setPost] = useState<any>(null);

  const router = useRouter();
  const { slug } = router.query;

  // const butter = Butter(process.env.NEXT_PUBLIC_BUTTER_CMS_API_KEY!);

  // const getPostBySlug = async (slug: string) => {
  //   butter.post
  //     .retrieve(slug)
  //     .then((res) => {
  //       if (res && res.data) {
  //         setPost(res.data);
  //       }
  //     })
  //     .catch((err) => {
  //       toast.error("Error fetching post");
  //     });
  // };

  // useEffect(() => {
  //   if (slug) {
  //     getPostBySlug(slug as string);
  //   }
  // }, [slug]);

  // if (!post) {
  //   return null;
  // }

  return (
    <>
      <DefaultLayout pageTitle="Articles">
        <GuideWrapper>
          <Box sx={{ width: "98%", m: "auto" }}>
            <Box
              sx={{
                width: "100%",
                "*": {
                  img: { maxWidth: "80vw", height: "auto" },
                  ul: { paddingLeft: "20px" },
                  h1: { fontSize: "30px", fontWeight: "500", color: "#0063F5" },
                  h2: {
                    fontSize: "25px",
                    fontWeight: "500",
                    marginTop: "25px",
                    marginBottom: "10px",
                  },
                  h3: {
                    fontSize: "20px",
                    fontWeight: "500",
                    marginTop: "20px",
                    marginBottom: "10px",
                  },
                },
              }}
            >
              <br />
              <CategoryTitle>{post.title}</CategoryTitle>
              <br />
              <hr />
              <br />
              <br />
              <ArticleCategoryDescription>
                <div dangerouslySetInnerHTML={{ __html: post.body }}></div>
              </ArticleCategoryDescription>
              <br />
            </Box>
          </Box>
        </GuideWrapper>
      </DefaultLayout>
    </>
  );
}

export default withAuth(Guide);
