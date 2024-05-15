import React, { useState } from "react";
import Butter from "buttercms";

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const butterApi = process.env.NEXT_PUBLIC_BUTTER_CMS_API_KEY;
  const butter = Butter(butterApi || "");
  console.log("%%%%%", butter);

  
    async function getPosts() {
      butter.post
        .list({ page: 1, page_size: 10 })
        .then(function (response) {
          console.log(response);
          // setPosts(response?.data);
        })
        .catch(function (error) {
          console.error(error);
        });
    }

    getPosts();
  console.log("first", posts);
  return <div></div>;
};

export default Blog;
