import React from "react";
import { DiscussionEmbed } from "disqus-react";

const DisqusComments = ({ post }) => {
  // Check if post is undefined or missing properties
  if (!post || !post.id || !post.slug || !post.title) {
    return <div>No post data available</div>;
  }

  const disqusShortname = "your-disqus-shortname"; // Replace with your Disqus shortname
  const disqusConfig = {
    url: `http://localhost:3000/feed/singleFeed/${post.slug}`,
    identifier: post.id.toString(), // Convert id to string if possible
    title: post.title // Title of the post
  };

  return (
    <div>
      <DiscussionEmbed shortname={disqusShortname} config={disqusConfig} />
    </div>
  );
};

export default DisqusComments;
