import React from "react";
import TraderNews from "./TraderNews";

const cards = [
  {
    imageUrl: "/EthPic.jpg",
    text: "By the look of things, #Bitcoin may regain its ATH early July before breaking it. Fingers crossed",
    name: "Lil Madiba",
    username: "antonio",
    time: "23h",
    verifyImageUrl: "/Verify.svg",
  },
  {
    videoUrl: "https://www.youtube.com/watch?v=wQHK8VF8WHI",
    text: "Watch this interesting video about Bitcoin trends",
    name: "Crypto Guru",
    username: "cryptoguru",
    time: "2d",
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
