import React from "react";

export const PnLIcon = ({
  fillColor,
  rotationDegree,
}: {
  fillColor?: string;
  rotationDegree?: number;
}) => {
  return (
    <svg
      width="15"
      height="9"
      viewBox="0 0 15 9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: `rotate(${rotationDegree || 0}deg)` }}
    >
      <path
        d="M1.59177 1.51465L7.36437 7.51465L13.137 1.51465"
        fill={fillColor ? fillColor : "#D8D8D8"}
      />
      <path
        d="M1.59177 1.51465L7.36437 7.51465L13.137 1.51465L1.59177 1.51465Z"
        stroke={fillColor ? fillColor : "#D8D8D8"}
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
