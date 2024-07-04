import React from "react";
import TraderNews from "./TraderNews";

const cards = [
  {
    imageUrl: "/Signals.png",
    name: "MaryAnn",
    username: "antonio",
    time: "23h",
    verifyImageUrl: "/Verify.svg",
    unorderedItems: [
      "Long #APEUSDT ",
      "Binance, Bybit UDT",
      "Entry 7.95 - 8.08",
      "Leverage: 3x",
      "Targets: 8.25 - 8.40-8.60-8.80-9.00",
      "Stop-loss: 7.68",
    ],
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

const Signals = () => {
  return (
    <div>
      <TraderNews title="" cards={cards} />
    </div>
  );
};

export default Signals;
