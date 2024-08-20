import React, { useState } from "react";
import { GetServerSideProps } from "next";
import { Box, Typography, TextField, Button, Skeleton } from "@mui/material";
import Image from "next/image";
import DefaultLayout from "@/components/layouts";
import { FETCH_FEED, MESSAGE_FEEDBACK } from "@/queries/feeds";
import { useMutation, useQuery } from "@apollo/client";

const FeedContent = ({ feedId }: { feedId: string }) => {
  const { data, loading, error } = useQuery(FETCH_FEED, {
    variables: { take: 10, skip: 0 },
    fetchPolicy: "network-only",
  });

  const [comment, setComment] = useState("");
  const [messageFeedback] = useMutation(MESSAGE_FEEDBACK);

  if (loading) {
    return (
      <DefaultLayout>
        <Box>
          <Skeleton variant="text" sx={{ fontSize: "1.4rem", width: "60%" }} />

          <Skeleton
            variant="rectangular"
            sx={{ width: "100%", height: "300px", margin: "2rem 0" }}
          />

          <Skeleton variant="text" sx={{ fontSize: "1rem", width: "90%" }} />
          <Skeleton variant="text" sx={{ fontSize: "1rem", width: "90%" }} />
          <Skeleton variant="text" sx={{ fontSize: "1rem", width: "90%" }} />
        </Box>
      </DefaultLayout>
    );
  }

  if (error) return <p>Error: {error.message}</p>;

  const feed = data?.feeds.find((feed: any) => feed.id === feedId);

  if (!feed)
    return (
      <p>
        No feeds found. <a href="">Reload</a>
      </p>
    );

  const handleCommentSubmit = async () => {
    try {
      await messageFeedback({
        variables: {
          data: {
            content: comment,
            feedId: feedId,
          },
        },
      });
      setComment("");
    } catch (error) {
      console.error("Error submitting comment:", error);
    }
  };

  return (
    <DefaultLayout>
      <Box sx={{ marginBottom: "2.5rem" }}>
        <Typography
          sx={{ fontFamily: "DM Sans", fontSize: "1.4rem", fontWeight: "500" }}
        >
          {feed.title}
        </Typography>
        <Box
          sx={{
            position: "relative",
            width: "100%",
            paddingBottom: "55.25%",
            margin: "2rem 0",
          }}
        >
          <Image
            src={feed?.photo || "/default-image.jpg"}
            alt={feed?.title}
            layout="fill"
            objectFit="cover"
            style={{ borderRadius: "4px" }}
          />
        </Box>
        <Typography
          sx={{
            fontFamily: "DM Sans",
            fontSize: "1rem",
            display: "flex",
            // textAlign: "center",
          }}
        >
          {feed?.content}
        </Typography>

        <Box sx={{ marginTop: "2rem" }}>
          <TextField
            label="Add a comment"
            variant="outlined"
            fullWidth
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            sx={{ marginBottom: "1rem" }}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleCommentSubmit}
          >
            Submit Comment
          </Button>
        </Box>

        {/* Display Comments */}
        <Box sx={{ marginTop: "2rem" }}>
          <Typography
            sx={{
              fontFamily: "DM Sans",
              fontSize: "1.2rem",
              fontWeight: "500",
            }}
          >
            Comments:
          </Typography>
          {feed.comments.map((comment: any) => (
            <Box
              key={comment.id}
              sx={{ marginTop: "1rem", paddingLeft: "1rem" }}
            >
              <Typography sx={{ fontSize: "1rem" }}>
                {comment.content}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </DefaultLayout>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { feedId } = context.query;
  console.log("feedId", feedId);

  if (typeof feedId !== "string") {
    return { notFound: true };
  }

  return {
    props: {
      feedId,
    },
  };
};

export default FeedContent;
