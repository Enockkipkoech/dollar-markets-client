import React, { useEffect, useState } from "react";
import { Stack, Skeleton, Box } from "@mui/material";

interface TransactionsSkeletonProps {
  numberOfSkeletons: number;
  variant: "largeCard" | "table";
  delay?: number;
}

const SkeletonLoader = ({
  numberOfSkeletons,
  variant,
  delay = 0,
}: TransactionsSkeletonProps) => {
  const [showSkeletons, setShowSkeletons] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSkeletons(true);
    }, delay);

    return () => clearTimeout(timer); // Clean up the timer on component unmount
  }, [delay]);

  const renderSkeletons = () => {
    const skeletons: JSX.Element[] = []; 
    for (let i = 0; i < numberOfSkeletons; i++) {
      skeletons.push(<Skeleton key={i} variant="rectangular" height={20} />);
    }
    return skeletons;
  };

  if (!showSkeletons) {
    return null; 
  }

  return (
    <Stack spacing={1}>
      {variant === "largeCard" ? (
        <Box>
          <Skeleton variant="rounded" height={100} sx={{ marginY: 3, width: "98%"}} />
        </Box>
      ) : (
        renderSkeletons()
      )}
    </Stack>
  );
};

export default SkeletonLoader;
