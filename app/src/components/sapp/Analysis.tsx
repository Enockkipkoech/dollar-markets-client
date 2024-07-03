import React from "react";
import TraderNews from "./TraderNews";

const cards = [
  {
    imageUrl: "/Analysis.png",
    name: "MaryAnn",
    username: "antonio",
    time: "23h",
    verifyImageUrl: "/Verify.svg",
    text: "BTC is approaching ATH. Once it rejects that support level, it’s likely to only go higher. Maybe even 150K!",
  },
  {
    videoUrl: "https://www.youtube.com/watch?v=wQHK8VF8WHI",
    text: "Watch this interesting video about Bitcoin trends",
    name: "Mustafa",
    username: "cryptoguru",
    time: "2d",
    verifyImageUrl: "/Verify.svg",
  },
];

const Analysis = () => {
  return (
    <div>
      <TraderNews title="" cards={cards} />
    </div>
  );
};

export default Analysis;
