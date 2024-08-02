import DefaultLayout from "@/components/layouts";
import Image from "next/image";
import React from "react";

interface TestingProps {
  header: string;
  imageSrc: string;
  description: string;
  styles?: React.CSSProperties;
}

const Testing = ({ header, imageSrc, description, styles }: TestingProps) => {
  return (
    <div style={styles}>
      <h1>{header}</h1>
      <Image src={imageSrc} alt={header} />
      <p>{description}</p>
    </div>
  );
};

export default Testing;

//usage

<Testing
  header="Testing"
  imageSrc="https://via.placeholder.com/150"
  description="This is a test component"
  styles={{ color: "red" }}
/>;
