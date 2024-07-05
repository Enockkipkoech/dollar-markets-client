import React from "react";
import TraderNews from "./TraderNews";

const cards = [
  {
    imageUrl: "/EthPic.jpg",
    text: "By the look of things, #Bitcoin may regain its ATH early July before breaking it. Fingers crossed",
    name: "Edith Ma",
    username: "edith",
    time: "23 min",
    verifyImageUrl: "/Verify.svg",
    chart: "/TraderG.avif",
  },
  {
    videoUrl: "https://www.youtube.com/watch?v=wQHK8VF8WHI",
    text: "Watch this interesting video about Bitcoin trends",
    name: "Zuena",
    username: "...crypto#",
    time: "2 sec",
    chart: "/TraderH.avif",
  },
];

const Posts = () => {
  return (
    <div>
      <TraderNews title="" cards={cards} />
    </div>
  );
};

export default Posts;
